<?php

namespace App\Models;

use App\Support\Money;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Membership extends Model
{
    protected $fillable = [
        'member_id',
        'membership_plan_id',
        'plan_name',
        'plan_duration_months',
        'plan_inclusions',
        'agreed_fee_paise',
        'paid_paise',
        'start_date',
        'expiry_date',
        'status',
        'notes',
        'created_by',
    ];

    protected function casts(): array
    {
        return [
            'plan_inclusions' => 'array',
            'agreed_fee_paise' => 'integer',
            'paid_paise' => 'integer',
            'plan_duration_months' => 'integer',
            'start_date' => 'date',
            'expiry_date' => 'date',
        ];
    }

    protected $appends = [
        'balance_paise',
        'formatted_agreed_fee',
        'formatted_paid',
        'formatted_balance',
    ];

    public function member(): BelongsTo
    {
        return $this->belongsTo(Member::class);
    }

    public function plan(): BelongsTo
    {
        return $this->belongsTo(MembershipPlan::class, 'membership_plan_id');
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class)->orderByDesc('payment_date')->orderByDesc('id');
    }

    public function getBalancePaiseAttribute(): int
    {
        return max(0, (int) $this->agreed_fee_paise - (int) $this->paid_paise);
    }

    public function getFormattedAgreedFeeAttribute(): string
    {
        return Money::formatInr((int) $this->agreed_fee_paise);
    }

    public function getFormattedPaidAttribute(): string
    {
        return Money::formatInr((int) $this->paid_paise);
    }

    public function getFormattedBalanceAttribute(): string
    {
        return Money::formatInr($this->balance_paise);
    }
}
