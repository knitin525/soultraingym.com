<?php

namespace App\Models;

use App\Support\Money;
use Illuminate\Database\Eloquent\Model;

class MembershipPlan extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'duration_months',
        'duration_label',
        'price_paise',
        'description',
        'inclusions',
        'support_note',
        'is_popular',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'inclusions' => 'array',
            'is_popular' => 'boolean',
            'is_active' => 'boolean',
            'price_paise' => 'integer',
            'duration_months' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    protected $appends = ['formatted_price'];

    public function getFormattedPriceAttribute(): string
    {
        return Money::formatInr((int) $this->price_paise);
    }
}
