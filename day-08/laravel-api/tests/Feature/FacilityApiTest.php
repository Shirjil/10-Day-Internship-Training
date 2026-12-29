<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\Department;
use App\Models\Facility;
use App\Models\User;

class FacilityApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_returns_ok(): void
    {
        $response = $this->getJson('/api/health');

        $response->assertStatus(200)
                 ->assertJson(['status' => 'ok']);
    }

    public function test_can_create_list_update_and_delete_facility(): void
    {
        $dept = Department::create([
            'name' => 'Sanitation',
            'code' => 'SAN-T',
            'budget' => 100000,
        ]);

        // CREATE
        $createRes = $this->postJson('/api/facilities', [
            'department_id' => $dept->id,
            'facility_code' => 'FAC-T01',
            'name' => 'Test Washroom',
            'location' => 'Floor 1',
            'facility_type' => 'washroom',
            'cleanliness_score' => 88.5,
            'status' => 'good',
        ]);
        $createRes->assertStatus(201)->assertJsonPath('data.facility_code', 'FAC-T01');
        $facilityId = $createRes->json('data.id');

        // LIST
        $this->getJson('/api/facilities')->assertStatus(200)->assertJsonCount(1, 'data');

        // UPDATE
        $this->putJson("/api/facilities/{$facilityId}", ['status' => 'needs_attention'])
             ->assertStatus(200)
             ->assertJsonPath('data.status', 'needs_attention');

        // DELETE
        $this->deleteJson("/api/facilities/{$facilityId}")->assertStatus(200);
        $this->assertDatabaseMissing('facilities', ['id' => $facilityId]);
    }

    public function test_creating_inspection_updates_facility_score_transactionally(): void
    {
        $dept = Department::create(['name' => 'Ops', 'code' => 'OPS-T', 'budget' => 50000]);
        $user = User::create([
            'name' => 'Inspector Test',
            'email' => 'inspector@test.local',
            'password' => bcrypt('secret123'),
            'role' => 'inspector',
        ]);
        $facility = Facility::create([
            'department_id' => $dept->id,
            'facility_code' => 'FAC-T02',
            'name' => 'South Lobby',
            'location' => 'Ground Floor',
            'facility_type' => 'lobby',
            'cleanliness_score' => 90,
            'status' => 'good',
        ]);

        $res = $this->postJson('/api/inspections', [
            'facility_id' => $facility->id,
            'inspector_id' => $user->id,
            'cleanliness_score' => 40,
            'odor_score' => 8,
            'waste_level' => 'high',
            'water_availability' => false,
            'footfall' => 120,
            'remarks' => 'Urgent cleaning needed',
        ]);

        $res->assertStatus(201);
        $this->assertDatabaseHas('facilities', [
            'id' => $facility->id,
            'status' => 'poor',
        ]);
    }
}
