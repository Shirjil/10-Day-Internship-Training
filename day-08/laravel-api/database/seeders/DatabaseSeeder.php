<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('users')->insert([
            ['id' => 1, 'name' => 'Aarav Mehta', 'email' => 'admin@facilityhub.local', 'password' => Hash::make('password123'), 'role' => 'admin', 'api_token' => 'demo-admin-token-day08-0001'],
            ['id' => 2, 'name' => 'Priya Sharma', 'email' => 'priya.inspector@facilityhub.local', 'password' => Hash::make('password123'), 'role' => 'inspector', 'api_token' => 'demo-inspector-token-day08-0002'],
            ['id' => 3, 'name' => 'Rohan Verma', 'email' => 'rohan.inspector@facilityhub.local', 'password' => Hash::make('password123'), 'role' => 'inspector', 'api_token' => 'demo-inspector-token-day08-0003'],
            ['id' => 4, 'name' => 'Neha Kapoor', 'email' => 'neha.staff@facilityhub.local', 'password' => Hash::make('password123'), 'role' => 'staff', 'api_token' => 'demo-staff-token-day08-0004'],
        ]);

        DB::table('departments')->insert([
            ['id' => 1, 'name' => 'Facilities & Maintenance', 'code' => 'FAC', 'location' => 'Building A - Ground Floor', 'budget' => 450000.00],
            ['id' => 2, 'name' => 'Sanitation & Hygiene', 'code' => 'SAN', 'location' => 'Building B - Service Wing', 'budget' => 380000.00],
            ['id' => 3, 'name' => 'IT & Smart Systems', 'code' => 'ITS', 'location' => 'Building A - 3rd Floor', 'budget' => 620000.00],
            ['id' => 4, 'name' => 'Administration & HR', 'code' => 'ADM', 'location' => 'Building C - 2nd Floor', 'budget' => 310000.00],
        ]);

        DB::table('employees')->insert([
            ['user_id' => 1, 'department_id' => 1, 'employee_code' => 'EMP-101', 'full_name' => 'Aarav Mehta', 'email' => 'admin@facilityhub.local', 'job_title' => 'Head of Facilities', 'salary' => 95000.00, 'hire_date' => '2022-03-15', 'status' => 'active'],
            ['user_id' => 2, 'department_id' => 2, 'employee_code' => 'EMP-102', 'full_name' => 'Priya Sharma', 'email' => 'priya.inspector@facilityhub.local', 'job_title' => 'Senior Hygiene Inspector', 'salary' => 68000.00, 'hire_date' => '2023-01-10', 'status' => 'active'],
            ['user_id' => 3, 'department_id' => 2, 'employee_code' => 'EMP-103', 'full_name' => 'Rohan Verma', 'email' => 'rohan.inspector@facilityhub.local', 'job_title' => 'Field Inspector', 'salary' => 54000.00, 'hire_date' => '2023-06-20', 'status' => 'active'],
            ['user_id' => 4, 'department_id' => 4, 'employee_code' => 'EMP-104', 'full_name' => 'Neha Kapoor', 'email' => 'neha.staff@facilityhub.local', 'job_title' => 'HR Coordinator', 'salary' => 62000.00, 'hire_date' => '2022-11-01', 'status' => 'active'],
            ['user_id' => null, 'department_id' => 3, 'employee_code' => 'EMP-105', 'full_name' => 'Kabir Nair', 'email' => 'kabir.nair@facilityhub.local', 'job_title' => 'Backend Developer', 'salary' => 105000.00, 'hire_date' => '2021-08-12', 'status' => 'active'],
            ['user_id' => null, 'department_id' => 3, 'employee_code' => 'EMP-106', 'full_name' => 'Ananya Joshi', 'email' => 'ananya.joshi@facilityhub.local', 'job_title' => 'IoT Engineer', 'salary' => 88000.00, 'hire_date' => '2024-02-05', 'status' => 'active'],
        ]);

        DB::table('facilities')->insert([
            ['id' => 1, 'department_id' => 2, 'facility_code' => 'FAC-001', 'name' => 'North Wing Washroom', 'location' => 'Building A - 1st Floor', 'facility_type' => 'washroom', 'cleanliness_score' => 42.50, 'status' => 'poor'],
            ['id' => 2, 'department_id' => 2, 'facility_code' => 'FAC-002', 'name' => 'Central Cafeteria', 'location' => 'Building B - Ground Floor', 'facility_type' => 'cafeteria', 'cleanliness_score' => 84.00, 'status' => 'good'],
            ['id' => 3, 'department_id' => 1, 'facility_code' => 'FAC-003', 'name' => 'Main Entrance Lobby', 'location' => 'Building A - Ground Floor', 'facility_type' => 'lobby', 'cleanliness_score' => 91.50, 'status' => 'good'],
            ['id' => 4, 'department_id' => 2, 'facility_code' => 'FAC-004', 'name' => 'East Parking Restroom', 'location' => 'Parking Block - Level 1', 'facility_type' => 'washroom', 'cleanliness_score' => 35.00, 'status' => 'poor'],
        ]);

        DB::table('inspections')->insert([
            ['facility_id' => 1, 'inspector_id' => 2, 'cleanliness_score' => 42.50, 'odor_score' => 7.50, 'waste_level' => 'high', 'water_availability' => true, 'footfall' => 320, 'remarks' => 'Soap dispenser empty.', 'inspected_at' => '2026-12-20 09:30:00'],
            ['facility_id' => 2, 'inspector_id' => 2, 'cleanliness_score' => 84.00, 'odor_score' => 2.00, 'waste_level' => 'low', 'water_availability' => true, 'footfall' => 540, 'remarks' => 'Clean and orderly.', 'inspected_at' => '2026-12-21 13:00:00'],
            ['facility_id' => 4, 'inspector_id' => 2, 'cleanliness_score' => 35.00, 'odor_score' => 8.90, 'waste_level' => 'critical', 'water_availability' => false, 'footfall' => 210, 'remarks' => 'No water supply.', 'inspected_at' => '2026-12-24 11:45:00'],
        ]);

        DB::table('complaints')->insert([
            ['facility_id' => 1, 'reported_by' => 4, 'title' => 'Empty soap dispensers', 'description' => 'Both dispensers are empty.', 'priority' => 'high', 'status' => 'open'],
            ['facility_id' => 4, 'reported_by' => 4, 'title' => 'No running water', 'description' => 'Taps have no water flow.', 'priority' => 'critical', 'status' => 'open'],
        ]);
    }
}
