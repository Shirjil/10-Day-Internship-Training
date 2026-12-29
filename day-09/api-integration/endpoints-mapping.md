# Day 8 -> Day 9 API Integration Mapping

Derived from `day-08/laravel-api/routes/api.php` in the attached Day 8 ZIP:

- `POST /api/auth/login` -> `AuthService.login()` (stores bearer token in `localStorage`)
- `POST /api/auth/register` -> `AuthService.register()`
- `GET /api/auth/me` -> `AuthService.fetchMe()` (attaches `Authorization: Bearer <token>` via `authInterceptor`)
- `POST /api/auth/logout` -> `AuthService.logout()`
- `GET /api/facilities` -> `FacilityApiService.getFacilities()`
- `GET /api/facilities/{id}` -> `FacilityApiService.getFacilityById()`
- `GET /api/inspections` -> `FacilityApiService.getInspections()`
- `POST /api/inspections` -> `FacilityApiService.createInspection()` (atomically updates facility score/status in Laravel)
- `GET /api/complaints` -> `FacilityApiService.getComplaints()`
- `POST /api/complaints` -> `FacilityApiService.createComplaint()`
- `PUT /api/complaints/{id}` -> `FacilityApiService.updateComplaintStatus()`
- `DELETE /api/complaints/{id}` -> `FacilityApiService.deleteComplaint()`
- `GET /api/analytics/poor-facilities` -> `FacilityApiService.getPoorFacilities()`
- `GET /api/analytics/complaint-counts` -> `FacilityApiService.getComplaintCounts()`
- `GET /api/analytics/department-salaries` -> `FacilityApiService.getDepartmentSalaries()`
