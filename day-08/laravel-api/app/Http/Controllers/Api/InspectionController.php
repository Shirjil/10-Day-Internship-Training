<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use App\Models\Inspection;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InspectionController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Inspection::with(['facility', 'inspector']);

        if ($request->filled('facility_id')) {
            $query->where('facility_id', $request->integer('facility_id'));
        }

        if ($request->filled('waste_level')) {
            $query->where('waste_level', $request->string('waste_level'));
        }

        $inspections = $query->orderByDesc('inspected_at')->get();

        return response()->json([
            'success' => true,
            'count' => $inspections->count(),
            'data' => $inspections,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'inspector_id' => 'required|exists:users,id',
            'cleanliness_score' => 'required|numeric|min:0|max:100',
            'odor_score' => 'required|numeric|min:0|max:10',
            'waste_level' => 'required|in:low,medium,high,critical',
            'water_availability' => 'required|boolean',
            'footfall' => 'required|integer|min:0',
            'remarks' => 'nullable|string',
            'inspected_at' => 'nullable|date',
        ]);

        // Database transaction ensures both the inspection record and facility status update succeed together
        $inspection = DB::transaction(function () use ($validated) {
            $record = Inspection::create([
                ...$validated,
                'inspected_at' => $validated['inspected_at'] ?? now(),
            ]);

            $score = (float) $validated['cleanliness_score'];
            $newStatus = $score < 50 ? 'poor' : ($score < 75 ? 'needs_attention' : 'good');

            Facility::where('id', $validated['facility_id'])->update([
                'cleanliness_score' => $score,
                'status' => $newStatus,
            ]);

            return $record;
        });

        return response()->json([
            'success' => true,
            'message' => 'Inspection recorded and facility status updated.',
            'data' => $inspection->load(['facility', 'inspector']),
        ], 201);
    }

    public function show(Inspection $inspection): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $inspection->load(['facility', 'inspector']),
        ]);
    }

    public function update(Request $request, Inspection $inspection): JsonResponse
    {
        $validated = $request->validate([
            'cleanliness_score' => 'sometimes|numeric|min:0|max:100',
            'odor_score' => 'sometimes|numeric|min:0|max:10',
            'waste_level' => 'sometimes|in:low,medium,high,critical',
            'water_availability' => 'sometimes|boolean',
            'footfall' => 'sometimes|integer|min:0',
            'remarks' => 'nullable|string',
        ]);

        $inspection->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Inspection updated successfully.',
            'data' => $inspection->fresh()->load(['facility', 'inspector']),
        ]);
    }

    public function destroy(Inspection $inspection): JsonResponse
    {
        $inspection->delete();

        return response()->json([
            'success' => true,
            'message' => 'Inspection deleted successfully.',
        ]);
    }
}
