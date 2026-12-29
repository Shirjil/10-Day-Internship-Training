-- =============================================================================
-- Day 8: Sample Seed Data (MySQL 8.0+ / MariaDB Compatible)
-- Password hash below represents bcrypt('password123') placeholder for demo
-- =============================================================================

USE facility_management;

-- 1. Users
INSERT INTO users (id, name, email, password, role, api_token) VALUES
(1, 'Aarav Mehta', 'admin@facilityhub.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'demo-admin-token-day08-0001'),
(2, 'Priya Sharma', 'priya.inspector@facilityhub.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'inspector', 'demo-inspector-token-day08-0002'),
(3, 'Rohan Verma', 'rohan.inspector@facilityhub.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'inspector', 'demo-inspector-token-day08-0003'),
(4, 'Neha Kapoor', 'neha.staff@facilityhub.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff', 'demo-staff-token-day08-0004');

-- 2. Departments
INSERT INTO departments (id, name, code, location, budget) VALUES
(1, 'Facilities & Maintenance', 'FAC', 'Building A - Ground Floor', 450000.00),
(2, 'Sanitation & Hygiene', 'SAN', 'Building B - Service Wing', 380000.00),
(3, 'IT & Smart Systems', 'ITS', 'Building A - 3rd Floor', 620000.00),
(4, 'Administration & HR', 'ADM', 'Building C - 2nd Floor', 310000.00);

-- 3. Employees
INSERT INTO employees (id, user_id, department_id, employee_code, full_name, email, job_title, salary, hire_date, status) VALUES
(1, 1, 1, 'EMP-101', 'Aarav Mehta', 'admin@facilityhub.local', 'Head of Facilities', 95000.00, '2022-03-15', 'active'),
(2, 2, 2, 'EMP-102', 'Priya Sharma', 'priya.inspector@facilityhub.local', 'Senior Hygiene Inspector', 68000.00, '2023-01-10', 'active'),
(3, 3, 2, 'EMP-103', 'Rohan Verma', 'rohan.inspector@facilityhub.local', 'Field Inspector', 54000.00, '2023-06-20', 'active'),
(4, 4, 4, 'EMP-104', 'Neha Kapoor', 'neha.staff@facilityhub.local', 'HR Coordinator', 62000.00, '2022-11-01', 'active'),
(5, NULL, 3, 'EMP-105', 'Kabir Nair', 'kabir.nair@facilityhub.local', 'Backend Developer', 105000.00, '2021-08-12', 'active'),
(6, NULL, 3, 'EMP-106', 'Ananya Joshi', 'ananya.joshi@facilityhub.local', 'IoT Engineer', 88000.00, '2024-02-05', 'active'),
(7, NULL, 1, 'EMP-107', 'Vikram Rao', 'vikram.rao@facilityhub.local', 'Maintenance Technician', 48000.00, '2024-05-18', 'active'),
(8, NULL, 2, 'EMP-108', 'Sonia Das', 'sonia.das@facilityhub.local', 'Sanitation Supervisor', 59000.00, '2023-09-01', 'on_leave');

-- 4. Facilities
INSERT INTO facilities (id, department_id, facility_code, name, location, facility_type, cleanliness_score, status) VALUES
(1, 2, 'FAC-001', 'North Wing Washroom', 'Building A - 1st Floor', 'washroom', 42.50, 'poor'),
(2, 2, 'FAC-002', 'Central Cafeteria', 'Building B - Ground Floor', 'cafeteria', 84.00, 'good'),
(3, 1, 'FAC-003', 'Main Entrance Lobby', 'Building A - Ground Floor', 'lobby', 91.50, 'good'),
(4, 2, 'FAC-004', 'East Parking Restroom', 'Parking Block - Level 1', 'washroom', 35.00, 'poor'),
(5, 1, 'FAC-005', 'West Corridor B2', 'Building B - 2nd Floor', 'corridor', 64.00, 'needs_attention'),
(6, 1, 'FAC-006', 'Lecture Hall 204', 'Building C - 2nd Floor', 'classroom', 78.50, 'good');

-- 5. Inspections
INSERT INTO inspections (id, facility_id, inspector_id, cleanliness_score, odor_score, waste_level, water_availability, footfall, remarks, inspected_at) VALUES
(1, 1, 2, 42.50, 7.50, 'high', 1, 320, 'Soap dispenser empty and floor wet near sink.', '2026-12-20 09:30:00'),
(2, 1, 3, 46.00, 6.80, 'high', 1, 290, 'Slight improvement after morning mop, still needs deep clean.', '2026-12-22 14:15:00'),
(3, 2, 2, 84.00, 2.00, 'low', 1, 540, 'Tables wiped and waste bins cleared on schedule.', '2026-12-21 13:00:00'),
(4, 3, 3, 91.50, 1.00, 'low', 1, 780, 'Lobby spotless and well ventilated.', '2026-12-23 10:00:00'),
(5, 4, 2, 35.00, 8.90, 'critical', 0, 210, 'Water supply interruption and overflowing bin.', '2026-12-24 11:45:00'),
(6, 5, 3, 64.00, 4.20, 'medium', 1, 410, 'Dust accumulation along window sills.', '2026-12-25 16:20:00'),
(7, 6, 2, 78.50, 2.50, 'low', 1, 150, 'Clean seating area; minor scuff marks on floor.', '2026-12-26 08:45:00');

-- 6. Complaints
INSERT INTO complaints (id, facility_id, reported_by, title, description, priority, status, resolved_at, created_at) VALUES
(1, 1, 4, 'Empty soap dispensers', 'Both liquid soap dispensers in North Wing Washroom have been empty since morning.', 'high', 'open', NULL, '2026-12-20 10:00:00'),
(2, 1, NULL, 'Slippery floor near entrance', 'Water pooling near the main washroom door creates a slip hazard.', 'critical', 'in_progress', NULL, '2026-12-21 09:15:00'),
(3, 4, 4, 'No running water', 'East Parking Restroom taps have no water flow since yesterday.', 'critical', 'open', NULL, '2026-12-24 12:00:00'),
(4, 4, 2, 'Overflowing trash bin', 'Trash bin is overflowing and causing strong odor.', 'high', 'open', NULL, '2026-12-24 12:30:00'),
(5, 5, 4, 'Dim corridor lighting', 'Two ceiling tubes near Room B204 are flickering.', 'medium', 'resolved', '2026-12-26 11:00:00', '2026-12-23 17:10:00'),
(6, 2, NULL, 'AC vent dripping', 'Minor condensation dripping near the south cafeteria table.', 'low', 'closed', '2026-12-22 16:00:00', '2026-12-21 14:30:00');
