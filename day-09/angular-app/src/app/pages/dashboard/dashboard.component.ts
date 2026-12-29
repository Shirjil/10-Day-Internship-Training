import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FacilityApiService } from '../../services/facility-api.service';
import { ComplaintCountRow, Facility, Inspection } from '../../models/api.models';
import { ChartBarItem, ScoreChartComponent } from '../../components/score-chart/score-chart.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ScoreChartComponent],
  template: `
    <section>
      <h2 style="margin: 0 0 16px 0;">Facility Overview</h2>
      <div *ngIf="loading" class="card">Loading dashboard statistics...</div>
      <div *ngIf="!loading">
        <div class="grid-4" style="margin-bottom: 18px;">
          <div class="card">
            <div style="color: var(--muted); font-size: 0.85rem;">Total Facilities</div>
            <div style="font-size: 1.8rem; font-weight: 700;">{{ facilities.length }}</div>
          </div>
          <div class="card">
            <div style="color: var(--muted); font-size: 0.85rem;">Avg Cleanliness Score</div>
            <div style="font-size: 1.8rem; font-weight: 700; color: var(--accent-2);">{{ avgScore }}</div>
          </div>
          <div class="card">
            <div style="color: var(--muted); font-size: 0.85rem;">Poor / Needs Attention</div>
            <div style="font-size: 1.8rem; font-weight: 700; color: var(--danger);">{{ poorCount }}</div>
          </div>
          <div class="card">
            <div style="color: var(--muted); font-size: 0.85rem;">Logged Inspections</div>
            <div style="font-size: 1.8rem; font-weight: 700; color: var(--accent);">{{ inspections.length }}</div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom: 18px;">
          <app-score-chart title="Cleanliness Score by Facility (0–100)" [maxValue]="100" [items]="scoreBars" />
          <app-score-chart title="Total Complaints by Facility" [maxValue]="maxComplaints" [items]="complaintBars" />
        </div>

        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <h3 style="margin: 0;">Recent Inspections</h3>
            <a routerLink="/inspections" class="btn btn-primary">+ New Inspection</a>
          </div>
          <table>
            <thead>
              <tr>
                <th>Facility</th>
                <th>Score</th>
                <th>Odor</th>
                <th>Waste</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let ins of inspections.slice(0, 5)">
                <td>{{ ins.facility?.name || ('Facility #' + ins.facility_id) }}</td>
                <td>{{ ins.cleanliness_score }}</td>
                <td>{{ ins.odor_score }}</td>
                <td><span class="badge badge-{{ ins.waste_level }}">{{ ins.waste_level }}</span></td>
                <td>{{ ins.inspected_at | date:'short' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `
})
export class DashboardComponent implements OnInit {
  loading = true;
  facilities: Facility[] = [];
  inspections: Inspection[] = [];
  complaintCounts: ComplaintCountRow[] = [];
  avgScore = '0.0';
  poorCount = 0;
  scoreBars: ChartBarItem[] = [];
  complaintBars: ChartBarItem[] = [];
  maxComplaints = 5;

  constructor(private readonly api: FacilityApiService) {}

  ngOnInit(): void {
    this.api.getFacilities().subscribe((facs) => {
      this.facilities = facs;
      const scores = facs.map((f) => Number(f.cleanliness_score) || 0);
      this.avgScore = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '0.0';
      this.poorCount = facs.filter((f) => f.status === 'poor' || Number(f.cleanliness_score) < 50).length;
      this.scoreBars = facs.map((f) => ({
        label: `${f.facility_code} — ${f.name}`,
        value: Number(f.cleanliness_score) || 0,
        color: Number(f.cleanliness_score) < 50 ? 'var(--danger)' : Number(f.cleanliness_score) < 75 ? 'var(--warn)' : 'var(--accent-2)'
      }));
      this.loading = false;
    });

    this.api.getInspections().subscribe((rows) => (this.inspections = rows));
    this.api.getComplaintCounts().subscribe((rows) => {
      this.complaintCounts = rows;
      this.complaintBars = rows.map((r) => ({
        label: `${r.facility_code} — ${r.facility_name}`,
        value: Number(r.total_complaints) || 0,
        color: 'var(--accent)'
      }));
      this.maxComplaints = Math.max(5, ...rows.map((r) => Number(r.total_complaints) || 0));
    });
  }
}
