<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FacilityController;
use App\Http\Controllers\Api\InspectionController;
use App\Http\Controllers\Api\ComplaintController;
use App\Http\Controllers\Api\AnalyticsController;

/*
|--------------------------------------------------------------------------
| API Routes (Prefix: /api)
| Flow: Request -> Route -> Middleware -> Controller -> Model -> DB -> Response
|--------------------------------------------------------------------------
*/

// Public Health Check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'Day 8 Facility Management Laravel API',
        'timestamp' => now()->toIso8601String(),
    ]);
});

// Basic Authentication Endpoints
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::middleware('api.token')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Analytics & SQL Summary Endpoints (Read-only)
Route::prefix('analytics')->group(function () {
    Route::get('/poor-facilities', [AnalyticsController::class, 'poorFacilities']);
    Route::get('/complaint-counts', [AnalyticsController::class, 'complaintCounts']);
    Route::get('/department-salaries', [AnalyticsController::class, 'departmentSalaries']);
});

// Core CRUD APIs
// Facilities CRUD: GET /api/facilities, POST /api/facilities, GET/PUT/PATCH/DELETE /api/facilities/{facility}
Route::apiResource('facilities', FacilityController::class);

// Inspections CRUD: GET /api/inspections, POST /api/inspections, GET/PUT/PATCH/DELETE /api/inspections/{inspection}
Route::apiResource('inspections', InspectionController::class);

// Complaints CRUD: GET /api/complaints, POST /api/complaints, GET/PUT/PATCH/DELETE /api/complaints/{complaint}
Route::apiResource('complaints', ComplaintController::class);
