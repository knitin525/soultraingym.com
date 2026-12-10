<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class MemberStory extends Model
{
    protected $fillable = [
        'member_name',
        'since_label',
        'before_image_path',
        'after_image_path',
        'before_date',
        'after_date',
        'milestone',
        'quote',
        'rating',
        'consent_recorded',
        'consent_note',
        'is_approved',
        'is_published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'before_date' => 'date',
            'after_date' => 'date',
            'consent_recorded' => 'boolean',
            'is_approved' => 'boolean',
            'is_published' => 'boolean',
            'rating' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    public function scopePubliclyVisible(Builder $query): Builder
    {
        return $query
            ->where('consent_recorded', true)
            ->where('is_approved', true)
            ->where('is_published', true);
    }
}
