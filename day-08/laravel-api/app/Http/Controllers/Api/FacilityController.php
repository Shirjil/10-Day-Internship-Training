<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FacilityController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Facility::with('department')->withCount(['inspections', 'complaints']);

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        if ($request->filled('facility_type')) {
            $query->where('facility_type', $request->string('facility_type'));
        }

        if ($request->filled('search')) {
            $search = $request->string('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%")
                  ->orWhere('facility_code', 'like', "%{$search}%");
            });
        }

        $facilities = $query->orderBy('id', 'asc')->get();

        return response()->json([
            'success' => true,
            'count' => $facilities->count(),
            'data' => $facilities,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'department_id' => 'required|exists:departments,id',
            'facility_code' => 'required|string|max:20|unique:facilities,facility_code',
            'name' => 'required|string|max:150',
            'location' => 'required|string|max:200',
            'facility_type' => 'required|in:washroom,cafeteria,lobby,corridor,parking,classroom',
            'cleanliness_score' => 'nullable|numeric|min:0|max:100',
            'status' => 'nullable|in:good,needs_attention,poor,under_maintenance',
        ]);

        $facility = Facility::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Facility created successfully.',
            'data' => $facility->load('department'),
        ], 201);
    }

    public function show(Facility $facility): JsonResponse
    {
        $facility->load(['department', 'inspections.inspector', 'complaints.reporter']);

        return response()->json([
            'success' => true,
            'data' => $facility,
        ]);
    }

    public function update(Request $request, Facility $facility): JsonResponse
    {
        $validated = $request->validate([
            'department_id' => 'sometimes|exists:departments,id',
            'facility_code' => 'sometimes|string|max:20|unique:facilities,facility_code,' . $facility->id,
            'name' => 'sometimes|string|max:150',
            'location' => 'sometimes|string|max:200',
            'facility_type' => 'sometimes|in:washroom,cafeteria,lobby,corridor,parking,classroom',
            'cleanliness_score' => 'sometimes|numeric|min:0|max:100',
            'status' => 'sometimes|in:good,needs_attention,poor,under_maintenance',
        ]);

        $facility->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Facility updated successfully.',
            'data' => $facility->fresh()->load('department'),
        ]);
    }

    public function destroy(Facility $facility): JsonResponse
    {
        $facility->delete();

        return response()->json([
            'success' => true,
            'message' => 'Facility deleted successfully.',
        ]);
    }
}
