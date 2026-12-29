export type FacilityStatus = 'good' | 'needs_attention' | 'poor' | 'under_maintenance';
export type FacilityType = 'washroom' | 'cafeteria' | 'lobby' | 'corridor' | 'parking' | 'classroom';
export type WasteLevel = 'low' | 'medium' | 'high' | 'critical';
export type ComplaintPriority = 'low' | 'medium' | 'high' | 'critical';
export type ComplaintStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type UserRole = 'admin' | 'inspector' | 'staff';

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  created_at?: string;
}

export interface AuthPayload {
  user: User;
  token: string;
}

export interface Department {
  id: number;
  name: string;
  code: string;
  location?: string | null;
  budget: string | number;
}

export interface Facility {
  id: number;
  department_id: number;
  facility_code: string;
  name: string;
  location: string;
  facility_type: FacilityType;
  cleanliness_score: number | string;
  status: FacilityStatus;
  inspections_count?: number;
  complaints_count?: number;
  department?: Department;
  inspections?: Inspection[];
  complaints?: Complaint[];
}

export interface Inspection {
  id: number;
  facility_id: number;
  inspector_id: number;
  cleanliness_score: number | string;
  odor_score: number | string;
  waste_level: WasteLevel;
  water_availability: boolean;
  footfall: number;
  remarks?: string | null;
  inspected_at: string;
  facility?: Facility;
  inspector?: User;
}

export interface CreateInspectionPayload {
  facility_id: number;
  inspector_id: number;
  cleanliness_score: number;
  odor_score: number;
  waste_level: WasteLevel;
  water_availability: boolean;
  footfall: number;
  remarks?: string;
  inspected_at?: string;
}

export interface Complaint {
  id: number;
  facility_id: number;
  reported_by?: number | null;
  title: string;
  description: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  resolved_at?: string | null;
  created_at?: string;
  facility?: Facility;
  reporter?: User | null;
}

export interface CreateComplaintPayload {
  facility_id: number;
  reported_by?: number | null;
  title: string;
  description: string;
  priority: ComplaintPriority;
  status?: ComplaintStatus;
}

export interface ComplaintCountRow {
  id: number;
  facility_code: string;
  facility_name: string;
  total_complaints: number;
  open_complaints: number;
  resolved_complaints: number;
}

export interface DepartmentSalaryRow {
  id: number;
  department_name: string;
  employee_count: number;
  average_salary: number | null;
  max_salary: number | null;
}
