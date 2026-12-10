<?php

namespace App\Models;

use App\Support\Money;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Payment extends Model
{
    protected $fillable = [
        'membership_id',
        'member_id',
        'receipt_number',
        'amount_paise',
        'payment_method',
        'payment_date',
        'reference_number',
        'notes',
        'idempotency_key',
        'recorded_by',
    ];

    protected function casts(): array
    {
        return [
            'amount_paise' => 'integer',
            'payment_date' => 'date',
        ];
    }

    protected $appends = ['formatted_amount', 'method_label'];

    public function membership(): BelongsTo
    {
        return $this->belongsTo(Membership::class);
    }

    public function member(): BelongsTo
    {
        return $this->belongsTo(Member::class);
    }

    public function recorder(): BelongsTo
    {
        return $this->belongsTo(User::class, 'recorded_by');
    }

    public function getFormattedAmountAttribute(): string
    {
        return Money::formatInr((int) $this->amount_paise);
    }

    public function getMethodLabelAttribute(): string
    {
        return match ($this->payment_method) {
            'upi' => 'UPI',
            'card' => 'Card',
            'bank_transfer' => 'Bank Transfer',
            default => 'Cash',
        };
    }

    public static function generateNextReceiptNumber(): string
    {
        $maxId = (int) static::query()->max('id');
        do {
            $maxId++;
            $receipt = 'STG-RCP-' . str_pad((string) $maxId, 5, '0', STR_PAD_LEFT);
        } while (static::query()->where('receipt_number', $receipt)->exists());

        return $receipt;
    }
}
