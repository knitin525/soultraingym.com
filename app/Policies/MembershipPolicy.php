<?php

namespace App\Policies;

use App\Models\Membership;
use App\Models\User;

class MembershipPolicy
{
    public function view(User $user, Membership $membership): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isMember() && $user->member?->id === $membership->member_id;
    }
}
