import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ChartBarItem {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-score-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h3 style="margin: 0 0 12px 0; font-size: 1rem;">{{ title }}</h3>
      <div *ngIf="items.length === 0" style="color: var(--muted); font-size: 0.9rem;">No chart data available.</div>
      <div *ngFor="let item of items" style="margin-bottom: 10px;">
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 4px;">
          <span>{{ item.label }}</span>
          <strong>{{ item.value }}</strong>
        </div>
        <div style="width: 100%; height: 10px; background: var(--bg); border-radius: 999px; overflow: hidden;">
          <div
            [style.width.%]="barPercent(item.value)"
            [style.background]="item.color || 'var(--accent)'"
            style="height: 100%; border-radius: 999px; transition: width 0.25s ease;">
          </div>
        </div>
      </div>
    </div>
  `
})
export class ScoreChartComponent {
  @Input() title = 'Metrics';
  @Input() maxValue = 100;
  @Input() items: ChartBarItem[] = [];

  barPercent(value: number): number {
    const safeMax = this.maxValue > 0 ? this.maxValue : Math.max(...this.items.map((i) => i.value), 1);
    return Math.max(0, Math.min(100, (Number(value) / safeMax) * 100));
  }
}
