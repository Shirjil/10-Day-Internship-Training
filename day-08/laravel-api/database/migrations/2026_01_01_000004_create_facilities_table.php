<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('facilities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('department_id')->constrained('departments')->restrictOnDelete();
            $table->string('facility_code', 20)->unique();
            $table->string('name', 150);
            $table->string('location', 200);
            $table->enum('facility_type', ['washroom', 'cafeteria', 'lobby', 'corridor', 'parking', 'classroom'])->default('washroom');
            $table->decimal('cleanliness_score', 4, 2)->default(0.00);
            $table->enum('status', ['good', 'needs_attention', 'poor', 'under_maintenance'])->default('good');
            $table->timestamps();

            $table->index(['status', 'cleanliness_score']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('facilities');
    }
};
