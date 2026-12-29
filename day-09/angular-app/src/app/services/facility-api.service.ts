import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ApiResponse,
  Complaint,
  ComplaintCountRow,
  ComplaintStatus,
  CreateComplaintPayload,
  CreateInspectionPayload,
  DepartmentSalaryRow,
  Facility,
  Inspection
} from '../models/api.models';
import {
  MOCK_COMPLAINTS,
  MOCK_COMPLAINT_COUNTS,
  MOCK_DEPT_SALARIES,
  MOCK_FACILITIES,
  MOCK_INSPECTIONS
} from './mock-data';

@Injectable({ providedIn: 'root' })
export class FacilityApiService {
  private readonly baseUrl = environment.apiBaseUrl;
  readonly usingMockMode = signal<boolean>(false);

  constructor(private readonly http: HttpClient) {}

  getFacilities(filters?: { status?: string; facility_type?: string; search?: string }): Observable<Facility[]> {
    let params = new HttpParams();
    if (filters?.status) params = params.set('status', filters.status);
    if (filters?.facility_type) params = params.set('facility_type', filters.facility_type);
    if (filters?.search) params = params.set('search', filters.search);

    return this.http.get<ApiResponse<Facility[]>>(`${this.baseUrl}/facilities`, { params }).pipe(
      tap(() => this.usingMockMode.set(false)),
      map((res) => res.data ?? []),
      catchError(() => this.fallbackFacilities(filters))
    );
  }

  getFacilityById(id: number): Observable<Facility | null> {
    return this.http.get<ApiResponse<Facility>>(`${this.baseUrl}/facilities/${id}`).pipe(
      tap(() => this.usingMockMode.set(false)),
      map((res) => res.data),
      catchError(() => {
        if (!environment.enableMockFallback) return of(null);
        this.usingMockMode.set(true);
        const found = MOCK_FACILITIES.find((f) => f.id === id) ?? null;
        return of(found);
      })
    );
  }

  getInspections(filters?: { facility_id?: number; waste_level?: string }): Observable<Inspection[]> {
    let params = new HttpParams();
    if (filters?.facility_id) params = params.set('facility_id', String(filters.facility_id));
    if (filters?.waste_level) params = params.set('waste_level', filters.waste_level);

    return this.http.get<ApiResponse<Inspection[]>>(`${this.baseUrl}/inspections`, { params }).pipe(
      tap(() => this.usingMockMode.set(false)),
      map((res) => res.data ?? []),
      catchError(() => {
        if (!environment.enableMockFallback) return of([]);
        this.usingMockMode.set(true);
        let rows = [...MOCK_INSPECTIONS];
        if (filters?.facility_id) rows = rows.filter((r) => r.facility_id === filters.facility_id);
        if (filters?.waste_level) rows = rows.filter((r) => r.waste_level === filters.waste_level);
        return of(rows);
      })
    );
  }

  createInspection(payload: CreateInspectionPayload): Observable<ApiResponse<Inspection>> {
    return this.http.post<ApiResponse<Inspection>>(`${this.baseUrl}/inspections`, payload);
  }

  getComplaints(filters?: { facility_id?: number; status?: string; priority?: string }): Observable<Complaint[]> {
    let params = new HttpParams();
    if (filters?.facility_id) params = params.set('facility_id', String(filters.facility_id));
    if (filters?.status) params = params.set('status', filters.status);
    if (filters?.priority) params = params.set('priority', filters.priority);

    return this.http.get<ApiResponse<Complaint[]>>(`${this.baseUrl}/complaints`, { params }).pipe(
      tap(() => this.usingMockMode.set(false)),
      map((res) => res.data ?? []),
      catchError(() => {
        if (!environment.enableMockFallback) return of([]);
        this.usingMockMode.set(true);
        let rows = [...MOCK_COMPLAINTS];
        if (filters?.status) rows = rows.filter((r) => r.status === filters.status);
        if (filters?.priority) rows = rows.filter((r) => r.priority === filters.priority);
        return of(rows);
      })
    );
  }

  createComplaint(payload: CreateComplaintPayload): Observable<ApiResponse<Complaint>> {
    return this.http.post<ApiResponse<Complaint>>(`${this.baseUrl}/complaints`, payload);
  }

  updateComplaintStatus(id: number, status: ComplaintStatus): Observable<ApiResponse<Complaint>> {
    return this.http.put<ApiResponse<Complaint>>(`${this.baseUrl}/complaints/${id}`, { status });
  }

  deleteComplaint(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.baseUrl}/complaints/${id}`);
  }

  getPoorFacilities(): Observable<Facility[]> {
    return this.http.get<ApiResponse<Facility[]>>(`${this.baseUrl}/analytics/poor-facilities`).pipe(
      map((res) => res.data ?? []),
      catchError(() => of(MOCK_FACILITIES.filter((f) => f.status === 'poor' || Number(f.cleanliness_score) < 50)))
    );
  }

  getComplaintCounts(): Observable<ComplaintCountRow[]> {
    return this.http.get<ApiResponse<ComplaintCountRow[]>>(`${this.baseUrl}/analytics/complaint-counts`).pipe(
      map((res) => res.data ?? []),
      catchError(() => of(MOCK_COMPLAINT_COUNTS))
    );
  }

  getDepartmentSalaries(): Observable<DepartmentSalaryRow[]> {
    return this.http.get<ApiResponse<DepartmentSalaryRow[]>>(`${this.baseUrl}/analytics/department-salaries`).pipe(
      map((res) => res.data ?? []),
      catchError(() => of(MOCK_DEPT_SALARIES))
    );
  }

  private fallbackFacilities(filters?: { status?: string; facility_type?: string; search?: string }): Observable<Facility[]> {
    if (!environment.enableMockFallback) return of([]);
    this.usingMockMode.set(true);
    let rows = [...MOCK_FACILITIES];
    if (filters?.status) rows = rows.filter((r) => r.status === filters.status);
    if (filters?.facility_type) rows = rows.filter((r) => r.facility_type === filters.facility_type);
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      rows = rows.filter((r) => r.name.toLowerCase().includes(s) || r.facility_code.toLowerCase().includes(s));
    }
    return of(rows);
  }
}
