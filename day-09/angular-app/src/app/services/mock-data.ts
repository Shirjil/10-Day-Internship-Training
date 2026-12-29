import { Complaint, ComplaintCountRow, DepartmentSalaryRow, Facility, Inspection } from '../models/api.models';

export const MOCK_FACILITIES: Facility[] = [
  {
    id: 1, department_id: 2, facility_code: 'FAC-001', name: 'North Wing Washroom',
    location: 'Building A - 1st Floor', facility_type: 'washroom', cleanliness_score: 42.5,
    status: 'poor', inspections_count: 2, complaints_count: 2,
    department: { id: 2, name: 'Sanitation & Hygiene', code: 'SAN', budget: 380000 }
  },
  {
    id: 2, department_id: 2, facility_code: 'FAC-002', name: 'Central Cafeteria',
    location: 'Building B - Ground Floor', facility_type: 'cafeteria', cleanliness_score: 84.0,
    status: 'good', inspections_count: 1, complaints_count: 1,
    department: { id: 2, name: 'Sanitation & Hygiene', code: 'SAN', budget: 380000 }
  },
  {
    id: 3, department_id: 1, facility_code: 'FAC-003', name: 'Main Entrance Lobby',
    location: 'Building A - Ground Floor', facility_type: 'lobby', cleanliness_score: 91.5,
    status: 'good', inspections_count: 1, complaints_count: 0,
    department: { id: 1, name: 'Facilities & Maintenance', code: 'FAC', budget: 450000 }
  },
  {
    id: 4, department_id: 2, facility_code: 'FAC-004', name: 'East Parking Restroom',
    location: 'Parking Block - Level 1', facility_type: 'washroom', cleanliness_score: 35.0,
    status: 'poor', inspections_count: 1, complaints_count: 2,
    department: { id: 2, name: 'Sanitation & Hygiene', code: 'SAN', budget: 380000 }
  }
];

export const MOCK_INSPECTIONS: Inspection[] = [
  {
    id: 1, facility_id: 1, inspector_id: 2, cleanliness_score: 42.5, odor_score: 7.5,
    waste_level: 'high', water_availability: true, footfall: 320,
    remarks: 'Soap dispenser empty and floor wet near sink.', inspected_at: '2026-12-20T09:30:00Z',
    facility: MOCK_FACILITIES[0], inspector: { id: 2, name: 'Priya Sharma', email: 'priya.inspector@facilityhub.local', role: 'inspector' }
  },
  {
    id: 2, facility_id: 2, inspector_id: 2, cleanliness_score: 84.0, odor_score: 2.0,
    waste_level: 'low', water_availability: true, footfall: 540,
    remarks: 'Tables wiped and bins cleared.', inspected_at: '2026-12-21T13:00:00Z',
    facility: MOCK_FACILITIES[1], inspector: { id: 2, name: 'Priya Sharma', email: 'priya.inspector@facilityhub.local', role: 'inspector' }
  }
];

export const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: 1, facility_id: 1, reported_by: 4, title: 'Empty soap dispensers',
    description: 'Both dispensers empty since morning.', priority: 'high', status: 'open',
    created_at: '2026-12-20T10:00:00Z', facility: MOCK_FACILITIES[0]
  },
  {
    id: 2, facility_id: 4, reported_by: 4, title: 'No running water',
    description: 'Taps have no water flow.', priority: 'critical', status: 'open',
    created_at: '2026-12-24T12:00:00Z', facility: MOCK_FACILITIES[3]
  }
];

export const MOCK_COMPLAINT_COUNTS: ComplaintCountRow[] = [
  { id: 1, facility_code: 'FAC-001', facility_name: 'North Wing Washroom', total_complaints: 2, open_complaints: 1, resolved_complaints: 0 },
  { id: 4, facility_code: 'FAC-004', facility_name: 'East Parking Restroom', total_complaints: 2, open_complaints: 2, resolved_complaints: 0 },
  { id: 2, facility_code: 'FAC-002', facility_name: 'Central Cafeteria', total_complaints: 1, open_complaints: 0, resolved_complaints: 1 }
];

export const MOCK_DEPT_SALARIES: DepartmentSalaryRow[] = [
  { id: 3, department_name: 'IT & Smart Systems', employee_count: 2, average_salary: 96500, max_salary: 105000 },
  { id: 1, department_name: 'Facilities & Maintenance', employee_count: 1, average_salary: 95000, max_salary: 95000 },
  { id: 2, department_id_alias: 2, department_name: 'Sanitation & Hygiene', employee_count: 2, average_salary: 61000, max_salary: 68000 } as unknown as DepartmentSalaryRow
];
