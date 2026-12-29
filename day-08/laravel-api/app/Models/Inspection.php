<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Inspection extends Model
{
    use HasFactory;

    protected $fillable = [
        'facility_id',
        'inspector_id',
        'cleanliness_score',
        'odor_score',
        'waste_level',
        'water_availability',
        'footfall',
        'remarks',
        'inspected_at',
    ];

    protected $casts = [
        'cleanliness_score' => 'decimal:2',
        'odor_score' => 'decimal:2',
        'water_availability' => 'boolean',
        'footfall' => 'integer',
        'inspected_at' => 'datetime',
    ];

    public function facility(): BelongsTo
    {
        return $this->belongsTo(Facility::class);
    }

    public function inspector(): BelongsTo
    {
        return $this->belongsTo(User::class, 'inspector_id');
    }
}
