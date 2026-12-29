import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FacilityApiService } from '../../services/facility-api.service';
import { Complaint, ComplaintPriority, ComplaintStatus, Facility } from '../../models/api.models';

@Component({
  selector: 'app-complaints',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <section>
      <h2 style="margin: 0 0 14px 0;">Complaints Management</h2>

      <div *ngIf="errorMsg" class="alert-error">{{ errorMsg }}</div>

      <div class="grid-2" style="margin-bottom: 18px;">
        <form class="card" [formGroup]="form" (ngSubmit)="submitComplaint()">
          <h3 style="margin: 0 0 12px 0;">Submit Complaint</h3>
          <div style="display: grid; gap: 10px;">
            <label>
              Facility
              <select formControlName="facility_id">
                <option *ngFor="let f of facilities" [value]="f.id">{{ f.facility_code }} - {{ f.name }}</option>
              </select>
            </label>
            <label>
              Title
              <input type="text" formControlName="title" placeholder="e.g., Broken tap" />
            </label>
            <label>
              Priority
              <select formControlName="priority">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </label>
            <label>
              Description
              <textarea formControlName="description" rows="3"></textarea>
            </label>
            <button type="submit" class="btn btn-primary" [disabled]="submitting">
              {{ submitting ? 'Submitting...' : 'Submit Complaint' }}
            </button>
          </div>
        </form>

        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <h3 style="margin: 0;">Complaints ({{ complaints.length }})</h3>
            <select [(ngModel)]="statusFilter" (change)="loadComplaints()" style="width: 170px;">
              <option value="">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div *ngIf="loading">Loading complaints...</div>
          <table *ngIf="!loading && complaints.length > 0">
            <thead>
              <tr>
                <th>Title</th>
                <th>Facility</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let c of complaints">
                <td>{{ c.title }}</td>
                <td>{{ c.facility?.name || ('#' + c.facility_id) }}</td>
                <td>{{ c.priority }}</td>
                <td><span class="badge badge-{{ c.status }}">{{ c.status }}</span></td>
                <td style="display: flex; gap: 6px;">
                  <button *ngIf="c.status !== 'resolved'" class="btn" (click)="changeStatus(c.id, 'resolved')">Resolve</button>
                  <button class="btn btn-danger" (click)="remove(c.id)">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `
})
export class ComplaintsComponent implements OnInit {
  form: FormGroup;
  facilities: Facility[] = [];
  complaints: Complaint[] = [];
  statusFilter = '';
  loading = true;
  submitting = false;
  errorMsg = '';

  constructor(private readonly fb: FormBuilder, private readonly api: FacilityApiService) {
    this.form = this.fb.group({
      facility_id: [1, Validators.required],
      title: ['', [Validators.required, Validators.maxLength(180)]],
      priority: ['medium' as ComplaintPriority, Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.api.getFacilities().subscribe((rows) => {
      this.facilities = rows;
      if (rows.length) this.form.patchValue({ facility_id: rows[0].id });
    });
    this.loadComplaints();
  }

  loadComplaints(): void {
    this.loading = true;
    this.api.getComplaints({ status: this.statusFilter || undefined }).subscribe((rows) => {
      this.complaints = rows;
      this.loading = false;
    });
  }

  submitComplaint(): void {
    this.errorMsg = '';
    if (this.form.invalid) {
      this.errorMsg = 'Title and description are required.';
      return;
    }
    this.submitting = true;
    const raw = this.form.value;
    this.api.createComplaint({
      facility_id: Number(raw.facility_id),
      title: raw.title,
      priority: raw.priority,
      description: raw.description
    }).subscribe({
      next: () => {
        this.submitting = false;
        this.form.patchValue({ title: '', description: '' });
        this.loadComplaints();
      },
      error: (err) => {
        this.submitting = false;
        this.errorMsg = err?.error?.message || 'Failed to submit complaint.';
      }
    });
  }

  changeStatus(id: number, status: ComplaintStatus): void {
    this.api.updateComplaintStatus(id, status).subscribe({
      next: () => this.loadComplaints(),
      error: (err) => (this.errorMsg = err?.error?.message || 'Update failed.')
    });
  }

  remove(id: number): void {
    this.api.deleteComplaint(id).subscribe({
      next: () => this.loadComplaints(),
      error: (err) => (this.errorMsg = err?.error?.message || 'Delete failed.')
    });
  }
}
