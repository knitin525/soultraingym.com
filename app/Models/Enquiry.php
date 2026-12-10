<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Enquiry extends Model
{
    protected $fillable = [
        'enquiry_type',
        'name',
        'phone',
        'email',
        'membership_plan_id',
        'program_interest',
        'goal',
        'preferred_date',
        'message',
        'status',
        'follow_up_notes',
        'converted_member_id',
        'converted_at',
        'email_notification_sent',
        'email_notification_error',
    ];

    protected function casts(): array
    {
        return [
            'preferred_date' => 'date',
            'converted_at' => 'datetime',
            'email_notification_sent' => 'boolean',
        ];
    }

    public function plan(): BelongsTo
    {
        return $this->belongsTo(MembershipPlan::class, 'membership_plan_id');
    }

    public function convertedMember(): BelongsTo
    {
        return $this->belongsTo(Member::class, 'converted_member_id');
    }
}
