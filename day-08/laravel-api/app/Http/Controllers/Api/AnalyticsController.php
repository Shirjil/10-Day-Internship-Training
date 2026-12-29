<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class AnalyticsController extends Controller
{
    public function poorFacilities(): JsonResponse
    {
        $facilities = Facility::with('department')
            ->where('status', 'poor')
            ->orWhere('cleanliness_score', '<', 50)
            ->orderBy('cleanliness_score', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'count' => $facilities->count(),
            'data' => $facilities,
        ]);
    }

    public function complaintCounts(): JsonResponse
    {
        $rows = DB::table('facilities as f')
            ->leftJoin('complaints as c', 'f.id', '=', 'c.facility_id')
            ->select(
                'f.id',
                'f.facility_code',
                'f.name as facility_name',
                DB::raw('COUNT(c.id) as total_complaints'),
                DB::raw("SUM(CASE WHEN c.status = 'open' THEN 1 ELSE 0 END) as open_complaints"),
                DB::raw("SUM(CASE WHEN c.status IN ('resolved', 'closed') THEN 1 ELSE 0 END) as resolved_complaints")
            )
            ->groupBy('f.id', 'f.facility_code', 'f.name')
            ->orderByDesc('total_complaints')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $rows,
        ]);
    }

    public function departmentSalaries(): JsonResponse
    {
        $rows = DB::table('departments as d')
            ->leftJoin('employees as e', 'd.id', '=', 'e.department_id')
            ->select(
                'd.id',
                'd.name as department_name',
                DB::raw('COUNT(e.id) as employee_count'),
                DB::raw('ROUND(AVG(e.salary), 2) as average_salary'),
                DB::raw('MAX(e.salary) as max_salary')
            )
            ->groupBy('d.id', 'd.name')
            ->orderByDesc('average_salary')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $rows,
        ]);
    }
}
