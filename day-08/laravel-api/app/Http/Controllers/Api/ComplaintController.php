<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ComplaintController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Complaint::with(['facility', 'reporter']);

        if ($request->filled('facility_id')) {
            $query->where('facility_id', $request->integer('facility_id'));
        }

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        if ($request->filled('priority')) {
            $query->where('priority', $request->string('priority'));
        }

        $complaints = $query->orderByDesc('created_at')->get();

        return response()->json([
            'success' => true,
            'count' => $complaints->count(),
            'data' => $complaints,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'reported_by' => 'nullable|exists:users,id',
            'title' => 'required|string|max:180',
            'description' => 'required|string',
            'priority' => 'required|in:low,medium,high,critical',
            'status' => 'sometimes|in:open,in_progress,resolved,closed',
        ]);

        $complaint = Complaint::create([
            ...$validated,
            'status' => $validated['status'] ?? 'open',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Complaint submitted successfully.',
            'data' => $complaint->load(['facility', 'reporter']),
        ], 201);
    }

    public function show(Complaint $complaint): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $complaint->load(['facility', 'reporter']),
        ]);
    }

    public function update(Request $request, Complaint $complaint): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:180',
            'description' => 'sometimes|string',
            'priority' => 'sometimes|in:low,medium,high,critical',
            'status' => 'sometimes|in:open,in_progress,resolved,closed',
        ]);

        if (isset($validated['status']) && in_array($validated['status'], ['resolved', 'closed'], true)) {
            $validated['resolved_at'] = $complaint->resolved_at ?? now();
        }

        $complaint->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Complaint updated successfully.',
            'data' => $complaint->fresh()->load(['facility', 'reporter']),
        ]);
    }

    public function destroy(Complaint $complaint): JsonResponse
    {
        $complaint->delete();

        return response()->json([
            'success' => true,
            'message' => 'Complaint deleted successfully.',
        ]);
    }
}
