<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Enquiry;
use App\Models\Member;
use App\Models\Membership;
use App\Models\MembershipPlan;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class EnquiryController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->query('status', 'all');
        $type = $request->query('type', 'all');
        $search = trim((string) $request->query('search', ''));

        $query = Enquiry::query()->with(['plan', 'convertedMember'])->orderByDesc('id');

        if ($status === 'open') {
            $query->whereIn('status', ['new', 'trial_pending', 'contacted', 'trial_confirmed']);
        } elseif ($status !== 'all') {
            $query->where('status', $status);
        }

        if ($type !== 'all') {
            $query->where('enquiry_type', $type);
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('goal', 'like', "%{$search}%");
            });
        }

        return Inertia::render('Admin/Enquiries', [
            'enquiries' => $query->paginate(20)->withQueryString(),
            'plans' => MembershipPlan::query()->where('is_active', true)->orderBy('sort_order')->get(),
            'filters' => [
                'status' => $status,
                'type' => $type,
                'search' => $search,
            ],
        ]);
    }

    public function update(Request $request, Enquiry $enquiry): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,contacted,trial_pending,trial_confirmed,converted,closed'],
            'follow_up_notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $enquiry->update($validated);

        return back()->with('success', 'Enquiry updated.');
    }

    public function convert(Request $request, Enquiry $enquiry): RedirectResponse
    {
        if ($enquiry->converted_member_id && Member::query()->where('id', $enquiry->converted_member_id)->exists()) {
            return redirect()->route('admin.members.show', $enquiry->converted_member_id)
                ->with('success', 'This enquiry was already converted. Opened existing member profile.');
        }

        $planId = $request->input('membership_plan_id') ?: $enquiry->membership_plan_id;

        $member = DB::transaction(function () use ($enquiry, $planId) {
            $lockedEnquiry = Enquiry::query()->lockForUpdate()->findOrFail($enquiry->id);
            if ($lockedEnquiry->converted_member_id) {
                return Member::query()->findOrFail($lockedEnquiry->converted_member_id);
            }

            $today = Carbon::now('Asia/Kolkata')->toDateString();

            $notesParts = array_filter([
                $lockedEnquiry->goal ? "Goal: {$lockedEnquiry->goal}" : null,
                $lockedEnquiry->follow_up_notes ?: $lockedEnquiry->message,
            ]);

            $member = Member::query()->create([
                'member_code' => Member::generateNextCode(),
                'full_name' => $lockedEnquiry->name,
                'phone' => $lockedEnquiry->phone,
                'email' => $lockedEnquiry->email,
                'notes' => $notesParts ? implode(' | ', $notesParts) : null,
                'status' => 'active',
                'joined_at' => $today,
            ]);

            if ($planId) {
                $plan = MembershipPlan::query()->find($planId);
                if ($plan) {
                    $start = Carbon::now('Asia/Kolkata')->startOfDay();
                    $expiry = $start->copy()->addMonths($plan->duration_months)->subDay();

                    Membership::query()->create([
                        'member_id' => $member->id,
                        'membership_plan_id' => $plan->id,
                        'plan_name' => $plan->name,
                        'plan_duration_months' => $plan->duration_months,
                        'plan_inclusions' => $plan->inclusions ?? [],
                        'agreed_fee_paise' => $plan->price_paise,
                        'paid_paise' => 0,
                        'start_date' => $start->toDateString(),
                        'expiry_date' => $expiry->toDateString(),
                        'status' => 'active',
                        'created_by' => Auth::id(),
                    ]);
                }
            }

            $lockedEnquiry->update([
                'converted_member_id' => $member->id,
                'converted_at' => Carbon::now('Asia/Kolkata'),
                'status' => 'converted',
            ]);

            return $member;
        });

        return redirect()->route('admin.members.show', $member->id)
            ->with('success', "Converted enquiry to member {$member->member_code}.");
    }
}
