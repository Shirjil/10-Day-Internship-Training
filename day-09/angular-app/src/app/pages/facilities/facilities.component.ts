import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacilityApiService } from '../../services/facility-api.service';
import { Facility } from '../../models/api.models';

@Component({
  selector: 'app-facilities',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section>
      <h2 style="margin: 0 0 14px 0;">Facilities</h2>

      <div class="card" style="margin-bottom: 16px;">
        <div class="grid-4">
          <input type="text" [(ngModel)]="search" placeholder="Search code, name, location..." (input)="applyFilters()" />
          <select [(ngModel)]="statusFilter" (change)="applyFilters()">
            <option value="">All Statuses</option>
            <option value="good">Good</option>
            <option value="needs_attention">Needs Attention</option>
            <option value="poor">Poor</option>
            <option value="under_maintenance">Under Maintenance</option>
          </select>
          <select [(ngModel)]="sortBy" (change)="applyFilters()">
            <option value="id">Sort: ID</option>
            <option value="score_asc">Score: Low to High</option>
            <option value="score_desc">Score: High to Low</option>
            <option value="name">Name: A–Z</option>
          </select>
          <button class="btn" (click)="resetFilters()">Reset</button>
        </div>
      </div>

      <div *ngIf="loading" class="card">Loading facilities...</div>

      <div class="card" *ngIf="!loading">
        <div *ngIf="pagedFacilities.length === 0" style="color: var(--muted);">No facilities match your filter.</div>
        <table *ngIf="pagedFacilities.length > 0">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Location</th>
              <th>Type</th>
              <th>Score</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let f of pagedFacilities">
              <td><strong>{{ f.facility_code }}</strong></td>
              <td>{{ f.name }}</td>
              <td>{{ f.location }}</td>
              <td>{{ f.facility_type }}</td>
              <td>{{ f.cleanliness_score }}</td>
              <td><span class="badge badge-{{ f.status }}">{{ f.status }}</span></td>
              <td><a [routerLink]="['/facilities', f.id]" class="btn">Details</a></td>
            </tr>
          </tbody>
        </table>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 14px;" *ngIf="filtered.length > pageSize">
          <span style="color: var(--muted); font-size: 0.85rem;">Page {{ page }} of {{ totalPages }}</span>
          <div style="display: flex; gap: 8px;">
            <button class="btn" [disabled]="page <= 1" (click)="page = page - 1">Prev</button>
            <button class="btn" [disabled]="page >= totalPages" (click)="page = page + 1">Next</button>
          </div>
        </div>
      </div>
    </section>
  `
})
export class FacilitiesComponent implements OnInit {
  loading = true;
  allFacilities: Facility[] = [];
  filtered: Facility[] = [];
  search = '';
  statusFilter = '';
  sortBy = 'id';
  page = 1;
  readonly pageSize = 6;

  constructor(private readonly api: FacilityApiService) {}

  ngOnInit(): void {
    this.api.getFacilities().subscribe((rows) => {
      this.allFacilities = rows;
      this.applyFilters();
      this.loading = false;
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
  }

  get pagedFacilities(): Facility[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  applyFilters(): void {
    this.page = 1;
    const q = this.search.trim().toLowerCase();
    let rows = this.allFacilities.filter((f) => {
      const matchesStatus = !this.statusFilter || f.status === this.statusFilter;
      const matchesSearch =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.facility_code.toLowerCase().includes(q) ||
        f.location.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });

    if (this.sortBy === 'score_asc') rows = [...rows].sort((a, b) => Number(a.cleanliness_score) - Number(b.cleanliness_score));
    if (this.sortBy === 'score_desc') rows = [...rows].sort((a, b) => Number(b.cleanliness_score) - Number(a.cleanliness_score));
    if (this.sortBy === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));

    this.filtered = rows;
  }

  resetFilters(): void {
    this.search = '';
    this.statusFilter = '';
    this.sortBy = 'id';
    this.applyFilters();
  }
}
