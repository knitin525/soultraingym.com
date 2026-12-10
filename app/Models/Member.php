<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Member extends Model
{
    protected $fillable = [
        'user_id',
        'member_code',
        'biometric_code',
        'full_name',
        'phone',
        'email',
        'gender',
        'date_of_birth',
        'address',
        'emergency_contact',
        'notes',
        'status',
        'joined_at',
    ];

    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date',
            'joined_at' => 'date',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function memberships(): HasMany
    {
        return $this->hasMany(Membership::class)->orderByDesc('start_date')->orderByDesc('id');
    }

    public function latestMembership(): HasOne
    {
        return $this->hasOne(Membership::class)->latestOfMany();
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class)->orderByDesc('payment_date')->orderByDesc('id');
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(MemberAttendance::class)->orderByDesc('attendance_date')->orderByDesc('id');
    }

    public static function generateNextCode(): string
    {
        $maxId = (int) static::query()->max('id');
        do {
            $maxId++;
            $code = 'STG-' . str_pad((string) $maxId, 4, '0', STR_PAD_LEFT);
        } while (static::query()->where('member_code', $code)->exists());

        return $code;
    }
}
