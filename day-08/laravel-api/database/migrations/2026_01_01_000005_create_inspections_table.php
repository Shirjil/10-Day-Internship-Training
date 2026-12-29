<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('inspections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('facility_id')->constrained('facilities')->cascadeOnDelete();
            $table->foreignId('inspector_id')->constrained('users')->restrictOnDelete();
            $table->decimal('cleanliness_score', 4, 2);
            $table->decimal('odor_score', 4, 2);
            $table->enum('waste_level', ['low', 'medium', 'high', 'critical'])->default('low');
            $table->boolean('water_availability')->default(true);
            $table->unsignedInteger('footfall')->default(0);
            $table->text('remarks')->nullable();
            $table->timestamp('inspected_at')->useCurrent();
            $table->timestamps();

            $table->index(['facility_id', 'inspected_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inspections');
    }
};
