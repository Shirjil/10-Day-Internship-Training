import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { FacilityApiService } from './services/facility-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div style="min-height: 100vh; display: flex; flex-direction: column;">
      <header style="background: var(--surface); border-bottom: 1px solid var(--border); padding: 12px 20px;">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
          <div style="font-weight: 700; font-size: 1.05rem;">
            Facility Inspection Hub <span style="color: var(--accent); font-size: 0.8rem;">Day 9</span>
          </div>
          <nav style="display: flex; flex-wrap: wrap; gap: 14px; align-items: center;">
            <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
            <a routerLink="/facilities" routerLinkActive="active">Facilities</a>
            <a routerLink="/inspections" routerLinkActive="active">Inspections</a>
            <a routerLink="/complaints" routerLinkActive="active">Complaints</a>
            <ng-container *ngIf="auth.currentUser() as user; else loggedOut">
              <span style="color: var(--muted); font-size: 0.85rem;">{{ user.name }}</span>
              <button class="btn" (click)="auth.logout()">Logout</button>
            </ng-container>
            <ng-template #loggedOut>
              <a routerLink="/login" class="btn btn-primary">Sign In</a>
            </ng-template>
          </nav>
        </div>
      </header>

      <main style="flex: 1; max-width: 1200px; width: 100%; margin: 0 auto; padding: 20px;">
        <div *ngIf="api.usingMockMode()" class="alert-warn">
          <strong>Mock Fallback Mode Active:</strong> Could not reach the Day 8 Laravel API. Displaying clearly labelled sample data until the backend is running.
        </div>
        <router-outlet />
      </main>
    </div>
  `
})
export class AppComponent {
  constructor(public readonly auth: AuthService, public readonly api: FacilityApiService) {}
}
