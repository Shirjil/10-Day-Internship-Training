import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FacilityApiService } from '../../services/facility-api.service';
import { Facility, Inspection, WasteLevel } from '../../models/api.models';

@Component({
  selector: 'app-inspections',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
      <h2 style="margin: 0 0 14px 0;">Inspections & New Inspection Form</h2>

      <div *ngIf="errorMsg" class="alert-error">{{ errorMsg }}</div>
      <div *ngIf="successMsg" class="card" style="border-color: var(--accent-2); color: #a7f3d0; margin-bottom: 14px;">{{ successMsg }}</div>

      <div class="grid-2" style="margin-bottom: 18px;">
        <form class="card" [formGroup]="form" (ngSubmit)="submitInspection()">
          <h3 style="margin: 0 0 12px 0;">Record Inspection</h3>
          <div style="display: grid; gap: 10px;">
            <label>
              Facility
              <select formControlName="facility_id">
                <option *ngFor="let f of facilities" [value]="f.id">{{ f.facility_code }} - {{ f.name }}</option>
              </select>
            </label>
            <label>
              Inspector User ID
              <input type="number" formControlName="inspector_id" min="1" />
            </label>
            <div class="grid-2">
              <label>
                Cleanliness Score (0–100)
                <input type="number" formControlName="cleanliness_score" min="0" max="100" step="0.5" />
              </label>
              <label>
                Odor Score (0–10)
                <input type="number" formControlName="odor_score" min="0" max="10" step="0.5" />
              </label>
            </div>
            <div class="grid-2">
              <label>
                Waste Level
                <select formControlName="waste_level">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </label>
              <label>
                Footfall
                <input type="number" formControlName="footfall" min="0" />
              </label>
            </div>
            <label style="display: flex; align-items: center; gap: 8px;">
              <input type="checkbox" formControlName="water_availability" style="width: auto;" />
              Water Available
            </label>
            <label>
              Remarks
              <textarea formControlName="remarks" rows="2"></textarea>
            </label>
            <button type="submit" class="btn btn-primary" [disabled]="submitting">
              {{ submitting ? 'Saving...' : 'Submit Inspection' }}
            </button>
          </div>
        </form>

        <div class="card">
          <h3 style="margin: 0 0 12px 0;">Inspection History ({{ inspections.length }})</h3>
          <div *ngIf="loading">Loading inspections...</div>
          <table *ngIf="!loading && inspections.length > 0">
            <thead>
              <tr>
                <th>Facility</th>
                <th>Score</th>
                <th>Waste</th>
                <th>Water</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let ins of inspections">
                <td>{{ ins.facility?.name || ('#' + ins.facility_id) }}</td>
                <td>{{ ins.cleanliness_score }}</td>
                <td><span class="badge badge-{{ ins.waste_level }}">{{ ins.waste_level }}</span></td>
                <td>{{ ins.water_availability ? 'Yes' : 'No' }}</td>
                <td>{{ ins.inspected_at | date:'short' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `
})
export class InspectionsComponent implements OnInit {
  form: FormGroup;
  facilities: Facility[] = [];
  inspections: Inspection[] = [];
  loading = true;
  submitting = false;
  errorMsg = '';
  successMsg = '';

  constructor(private readonly fb: FormBuilder, private readonly api: FacilityApiService) {
    this.form = this.fb.group({
      facility_id: [1, Validators.required],
      inspector_id: [2, [Validators.required, Validators.min(1)]],
      cleanliness_score: [75, [Validators.required, Validators.min(0), Validators.max(100)]],
      odor_score: [2.5, [Validators.required, Validators.min(0), Validators.max(10)]],
      waste_level: ['low' as WasteLevel, Validators.required],
      water_availability: [true],
      footfall: [180, [Validators.required, Validators.min(0)]],
      remarks: ['']
    });
  }

  ngOnInit(): void {
    this.api.getFacilities().subscribe((rows) => {
      this.facilities = rows;
      if (rows.length) {
        this.form.patchValue({ facility_id: rows[0].id });
      }
    });
    this.loadInspections();
  }

  loadInspections(): void {
    this.loading = true;
    this.api.getInspections().subscribe((rows) => {
      this.inspections = rows;
      this.loading = false;
    });
  }

  submitInspection(): void {
    this.errorMsg = '';
    this.successMsg = '';
    if (this.form.invalid) {
      this.errorMsg = 'Please fill all required inspection fields with valid ranges.';
      return;
    }
    this.submitting = true;
    const raw = this.form.value;
    this.api.createInspection({
      facility_id: Number(raw.facility_id),
      inspector_id: Number(raw.inspector_id),
      cleanliness_score: Number(raw.cleanliness_score),
      odor_score: Number(raw.odor_score),
      waste_level: raw.waste_level,
      water_availability: Boolean(raw.water_availability),
      footfall: Number(raw.footfall),
      remarks: raw.remarks || ''
    }).subscribe({
      next: (res) => {
        this.submitting = false;
        this.successMsg = res.message || 'Inspection recorded and facility status updated.';
        this.loadInspections();
      },
      error: (err) => {
        this.submitting = false;
        this.errorMsg = err?.error?.message || 'Failed to save inspection. Ensure Laravel API is running.';
      }
    });
  }
}
