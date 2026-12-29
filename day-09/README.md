# Day 9: Angular Facility Inspection Dashboard

## Overview
Day 9 of the **10-Day Intern Technical Training & Domain Assessment Program**. This Angular 18 application connects to the Day 8 Laravel 11 REST API to provide a Facility Inspection Dashboard.

## Features
- **Dashboard Overview:** KPI cards, cleanliness score bar chart, complaint count bar chart, and recent inspections.
- **Facilities Listing & Details:** Search, status filter, sorting, pagination, and `/facilities/:id` detail view with inspection history and complaints.
- **Inspections:** Reactive form to record inspections (`POST /api/inspections`) and view inspection history.
- **Complaints Management:** Submit complaints, filter by status, mark resolved, and delete complaints.
- **Authentication:** Bearer-token login (`POST /api/auth/login`) with an HTTP interceptor attaching `Authorization: Bearer <token>`.
- **Mock Fallback Mode:** Clearly labelled banner when the Laravel backend is unreachable (`enableMockFallback: true` in dev environment).

## Prerequisites & Installation (Windows 11 CMD)
1. Node.js 18+ and npm.
2. Open CMD in `day-09\angular-app`:
   ```cmd
   cd day-09\angular-app
   npm install
   ```

## Configuring the Laravel API URL
Edit `src/environments/environment.ts` (and `environment.prod.ts` for production):
```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://127.0.0.1:8000/api',
  enableMockFallback: true
};
```

## Connecting & Authenticating with Day 8
1. Start the Day 8 Laravel server: `php artisan serve` (runs on `http://127.0.0.1:8000`).
2. Open `/login` in Angular and sign in with seeded credentials (e.g., `admin@facilityhub.local` / `password123`).

## Running & Building
```cmd
npm start
npm run build
```

## Known Limitations
- Charts are built with lightweight CSS/HTML progress bars (no Chart.js dependency).
- `npm install`, `tsc`, `ng build`, and browser tests could not be executed in the offline sandbox.
