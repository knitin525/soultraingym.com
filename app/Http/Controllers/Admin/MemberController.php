<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Member;
use App\Models\MemberAttendance;
use App\Models\Membership;
use App\Models\MembershipPlan;
use App\Models\User;
use App\Support\AttendanceCalendarBuilder;
use App\Support\Money;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class MemberController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->query('status', 'active');
        $filter = $request->query('filter', 'all');
        $search = trim((string) $request->query('search', ''));

        $now = Carbon::now('Asia/Kolkata');
        $today = $now->toDateString();
        $sevenDaysLater = $now->copy()->addDays(7)->toDateString();
        $monthStart = $now->copy()->startOfMonth()->toDateString();
        $monthEnd = $now->copy()->endOfMonth()->toDateString();

        $query = Member::query()->with(['latestMembership', 'user'])->orderByDesc('id');

        if ($status !== 'all') {
            $query->where('status', $status);
        }

        if ($filter === 'new_month') {
            $query->whereBetween('joined_at', [$monthStart, $monthEnd]);
        } elseif ($filter === 'expiring') {
            $query->whereHas('memberships', function ($q) use ($today, $sevenDaysLater) {
                $q->where('status', 'active')->whereBetween('expiry_date', [$today, $sevenDaysLater]);
            });
        } elseif ($filter === 'due') {
            $query->whereHas('memberships', function ($q) {
                $q->where('status', 'active')->whereColumn('paid_paise', '<', 'agreed_fee_paise');
            });
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%")
                    ->orWhere('member_code', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        return Inertia::render('Admin/Members', [
            'members' => $query->paginate(20)->withQueryString(),
            'plans' => MembershipPlan::query()->where('is_active', true)->orderBy('sort_order')->get(),
            'filters' => [
                'status' => $status,
                'filter' => $filter,
                'search' => $search,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'min:2', 'max:150'],
            'phone' => ['required', 'string', 'min:8', 'max:25'],
            'email' => ['nullable', 'email', 'max:160'],
            'gender' => ['nullable', 'in:male,female,other'],
            'address' => ['nullable', 'string', 'max:255'],
            'emergency_contact' => ['nullable', 'string', 'max:160'],
            'notes' => ['nullable', 'string', 'max:1500'],
            'membership_plan_id' => ['nullable', 'integer', 'exists:membership_plans,id'],
            'start_date' => ['nullable', 'date'],
            'custom_fee_rupees' => ['nullable', 'numeric', 'min:0'],
        ]);

        $member = DB::transaction(function () use ($validated) {
            $today = Carbon::now('Asia/Kolkata')->toDateString();

            $member = Member::query()->create([
                'member_code' => Member::generateNextCode(),
                'full_name' => $validated['full_name'],
                'phone' => $validated['phone'],
                'email' => $validated['email'] ?? null,
                'gender' => $validated['gender'] ?? null,
                'address' => $validated['address'] ?? null,
                'emergency_contact' => $validated['emergency_contact'] ?? null,
                'notes' => $validated['notes'] ?? null,
                'status' => 'active',
                'joined_at' => $validated['start_date'] ?? $today,
            ]);

            if (!empty($validated['membership_plan_id'])) {
                $plan = MembershipPlan::query()->findOrFail($validated['membership_plan_id']);
                $start = Carbon::parse($validated['start_date'] ?? $today, 'Asia/Kolkata')->startOfDay();
                $expiry = $start->copy()->addMonths($plan->duration_months)->subDay();
                $feePaise = isset($validated['custom_fee_rupees']) && $validated['custom_fee_rupees'] !== ''
                    ? Money::rupeesToPaise($validated['custom_fee_rupees'])
                    : $plan->price_paise;

                Membership::query()->create([
                    'member_id' => $member->id,
                    'membership_plan_id' => $plan->id,
                    'plan_name' => $plan->name,
                    'plan_duration_months' => $plan->duration_months,
                    'plan_inclusions' => $plan->inclusions ?? [],
                    'agreed_fee_paise' => $feePaise,
                    'paid_paise' => 0,
                    'start_date' => $start->toDateString(),
                    'expiry_date' => $expiry->toDateString(),
                    'status' => 'active',
                    'created_by' => Auth::id(),
                ]);
            }

            return $member;
        });

        return redirect()->route('admin.members.show', $member->id)
            ->with('success', "Member {$member->member_code} created.");
    }

    public function show(Request $request, Member $member): Response
    {
        $member->load(['memberships.payments', 'payments', 'user']);

        return Inertia::render('Admin/MemberShow', [
            'member' => $member,
            'plans' => MembershipPlan::query()->where('is_active', true)->orderBy('sort_order')->get(),
            'attendanceCalendar' => AttendanceCalendarBuilder::buildForMonth($member, $request->query('month')),
            'today' => Carbon::now('Asia/Kolkata')->toDateString(),
        ]);
    }

    public function update(Request $request, Member $member): RedirectResponse
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'min:2', 'max:150'],
            'phone' => ['required', 'string', 'min:8', 'max:25'],
            'email' => ['nullable', 'email', 'max:160'],
            'biometric_code' => ['nullable', 'string', 'max:60', Rule::unique('members', 'biometric_code')->ignore($member->id)],
            'address' => ['nullable', 'string', 'max:255'],
            'emergency_contact' => ['nullable', 'string', 'max:160'],
            'notes' => ['nullable', 'string', 'max:1500'],
            'status' => ['required', 'in:active,archived'],
        ]);

        $validated['biometric_code'] = !empty($validated['biometric_code']) ? trim($validated['biometric_code']) : null;

        $member->update($validated);

        if ($member->user) {
            $userUpdates = ['phone' => $validated['phone']];
            if ($member->user->role === 'member') {
                $userUpdates['name'] = $validated['full_name'];
            }
            $member->user->update($userUpdates);
        }

        return back()->with('success', 'Member profile updated.');
    }

    public function renew(Request $request, Member $member): RedirectResponse
    {
        $validated = $request->validate([
            'membership_plan_id' => ['required', 'integer', 'exists:membership_plans,id'],
            'start_date' => ['required', 'date'],
            'custom_fee_rupees' => ['nullable', 'numeric', 'min:0'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $plan = MembershipPlan::query()->findOrFail($validated['membership_plan_id']);
        $start = Carbon::parse($validated['start_date'], 'Asia/Kolkata')->startOfDay();
        $expiry = $start->copy()->addMonths($plan->duration_months)->subDay();
        $feePaise = isset($validated['custom_fee_rupees']) && $validated['custom_fee_rupees'] !== ''
            ? Money::rupeesToPaise($validated['custom_fee_rupees'])
            : $plan->price_paise;

        Membership::query()->create([
            'member_id' => $member->id,
            'membership_plan_id' => $plan->id,
            'plan_name' => $plan->name,
            'plan_duration_months' => $plan->duration_months,
            'plan_inclusions' => $plan->inclusions ?? [],
            'agreed_fee_paise' => $feePaise,
            'paid_paise' => 0,
            'start_date' => $start->toDateString(),
            'expiry_date' => $expiry->toDateString(),
            'status' => 'active',
            'notes' => $validated['notes'] ?? null,
            'created_by' => Auth::id(),
        ]);

        return back()->with('success', "Membership renewed on {$plan->name} plan.");
    }

    public function portalAccess(Request $request, Member $member): RedirectResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:160'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $email = mb_strtolower(trim($validated['email']));

        $existingUser = User::query()
            ->with('member')
            ->whereRaw('LOWER(email) = ?', [$email])
            ->when($member->user_id, fn ($q) => $q->where('id', '!=', $member->user_id))
            ->first();

        if ($existingUser) {
            if ($existingUser->member && $existingUser->member->id !== $member->id) {
                return back()->withErrors(['email' => 'This email is already assigned to another member account.']);
            }

            if (in_array($existingUser->role, ['admin', 'staff'], true) && $existingUser->id !== Auth::id()) {
                return back()->withErrors(['email' => 'This email belongs to another staff/admin account.']);
            }

            $existingUser->update([
                'phone' => $existingUser->phone ?: $member->phone,
                'password' => Hash::make($validated['password']),
                'is_active' => true,
            ]);

            $member->update([
                'user_id' => $existingUser->id,
                'email' => $member->email ?: $email,
            ]);

            return back()->with('success', 'Member portal login credentials saved.');
        }

        if ($member->user) {
            $member->user->update([
                'name' => $member->full_name,
                'email' => $email,
                'phone' => $member->phone,
                'password' => Hash::make($validated['password']),
                'is_active' => true,
            ]);
        } else {
            $user = User::query()->create([
                'name' => $member->full_name,
                'email' => $email,
                'phone' => $member->phone,
                'role' => 'member',
                'is_active' => true,
                'password' => Hash::make($validated['password']),
            ]);
            $member->update([
                'user_id' => $user->id,
                'email' => $member->email ?: $email,
            ]);
        }

        return back()->with('success', 'Member portal login credentials saved.');
    }

    public function recordAttendance(Request $request, Member $member): RedirectResponse
    {
        $validated = $request->validate([
            'attendance_date' => ['required', 'date'],
            'status' => ['required', 'in:present,absent,leave,holiday'],
            'check_in_time' => ['nullable', 'date_format:H:i'],
            'notes' => ['nullable', 'string', 'max:255'],
        ]);

        $checkInAt = null;
        if ($validated['status'] === 'present') {
            $timeStr = $validated['check_in_time'] ?: Carbon::now('Asia/Kolkata')->format('H:i');
            $checkInAt = Carbon::parse("{$validated['attendance_date']} {$timeStr}", 'Asia/Kolkata');
        }

        MemberAttendance::query()->updateOrCreate(
            [
                'member_id' => $member->id,
                'attendance_date' => $validated['attendance_date'],
            ],
            [
                'status' => $validated['status'],
                'check_in_at' => $checkInAt,
                'source' => 'manual',
                'recorded_by' => Auth::id(),
                'notes' => $validated['notes'] ?? null,
            ]
        );

        return back()->with('success', 'Member attendance updated.');
    }
}
