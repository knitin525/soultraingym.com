<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MemberStory extends Model
{
    protected $fillable = [
        'member_name',
        'since_label',
        'quote',
        'rating',
        'is_published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'rating' => 'integer',
            'sort_order' => 'integer',
        ];
    }
}
