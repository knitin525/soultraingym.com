<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'role',
        'is_active',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
        ];
    }

    public function isAdmin(): bool
    {
        return in_array($this->role, ['admin', 'staff'], true) && $this->is_active;
    }

    public function isMember(): bool
    {
        if (!$this->is_active) {
            return false;
        }

        return $this->role === 'member'
            || ($this->relationLoaded('member') ? $this->member !== null : $this->member()->exists());
    }

    public function member(): HasOne
    {
        return $this->hasOne(Member::class);
    }
}
