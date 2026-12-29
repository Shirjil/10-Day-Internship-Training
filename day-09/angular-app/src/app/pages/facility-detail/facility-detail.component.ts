import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FacilityApiService } from '../../services/facility-api.service';
import { Facility } from '../../models/api.models';

@Component({
  selector: 'app-facility-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section>
      <div style="margin-bottom: 12px;">
        <a routerLink="/facilities" class="btn">← Back to Facilities</a>
      </div>
      <div *ngIf="loading" class="card">Loading facility details...</div>
      <div *ngIf="!loading && !facility" class="card">Facility not found.</div>
      <div *ngIf="!loading && facility">
        <div class="card" style="margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h2 style="margin: 0;">{{ facility.name }} ({{ facility.facility_code }})</h2>
              <p style="margin: 4px 0 0 0; color: var(--muted);">{{ facility.location }} • {{ facility.department?.name }}</p>
            </div>
            <span class="badge badge-{{ facility.status }}">{{ facility.status }}</span>
          </div>
          <p style="margin-top: 12px;">Cleanliness Score: <strong>{{ facility.cleanliness_score }} / 100</strong></p>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="margin: 0 0 10px 0;">Inspection History</h3>
            <div *ngIf="!facility.inspections?.length" style="color: var(--muted);">No inspections recorded.</div>
            <table *ngIf="facility.inspections?.length">
              <thead><tr><th>Score</th><th>Odor</th><th>Waste</th><th>Date</th></tr></thead>
              <tbody>
                <tr *ngFor="let i of facility.inspections">
                  <td>{{ i.cleanliness_score }}</td>
                  <td>{{ i.odor_score }}</td>
                  <td>{{ i.waste_level }}</td>
                  <td>{{ i.inspected_at | date:'short' }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="card">
            <h3 style="margin: 0 0 10px 0;">Complaints</h3>
            <div *ngIf="!facility.complaints?.length" style="color: var(--muted);">No complaints logged.</div>
            <table *ngIf="facility.complaints?.length">
              <thead><tr><th>Title</th><th>Priority</th><th>Status</th></tr></thead>
              <tbody>
                <tr *ngFor="let c of facility.complaints">
                  <td>{{ c.title }}</td>
                  <td>{{ c.priority }}</td>
                  <td><span class="badge badge-{{ c.status }}">{{ c.status }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `
})
export class FacilityDetailComponent implements OnInit {
  loading = true;
  facility: Facility | null = null;

  constructor(private readonly route: ActivatedRoute, private readonly api: FacilityApiService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getFacilityById(id).subscribe((fac) => {
      this.facility = fac;
      this.loading = false;
    });
  }
}
