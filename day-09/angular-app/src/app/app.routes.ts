import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { FacilitiesComponent } from './pages/facilities/facilities.component';
import { FacilityDetailComponent } from './pages/facility-detail/facility-detail.component';
import { InspectionsComponent } from './pages/inspections/inspections.component';
import { ComplaintsComponent } from './pages/complaints/complaints.component';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'facilities', component: FacilitiesComponent },
  { path: 'facilities/:id', component: FacilityDetailComponent },
  { path: 'inspections', component: InspectionsComponent },
  { path: 'complaints', component: ComplaintsComponent },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: 'dashboard' }
];
