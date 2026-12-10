<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\SiteSetting;
use App\Support\AttendanceCalendarBuilder;
use App\Support\Money;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PortalController extends Controller
{
    use AuthorizesRequests;

    public function index(Request $request): Response
    {
        $member = $request->user()->member;

        if (!$member) {
            return Inertia::render('Member/Portal', [
                'member' => null,
                'summary' => null,
            ]);
        }

        $member->load([
            'memberships' => fn ($q) => $q->orderByDesc('start_date')->orderByDesc('id'),
            'payments' => fn ($q) => $q->with('membership')->orderByDesc('payment_date')->orderByDesc('id'),
        ]);

        $totalAgreed = (int) $member->memberships->sum('agreed_fee_paise');
        $totalPaid = (int) $member->memberships->sum('paid_paise');
        $outstanding = max(0, $totalAgreed - $totalPaid);
        $currentMembership = $member->memberships->firstWhere('status', 'active') ?? $member->memberships->first();

        $attendanceCalendar = AttendanceCalendarBuilder::buildForMonth($member, $request->query('month'));

        return Inertia::render('Member/Portal', [
            'member' => $member,
            'currentMembership' => $currentMembership,
            'attendanceCalendar' => $attendanceCalendar,
            'summary' => [
                'totalAgreedFormatted' => Money::formatInr($totalAgreed),
                'totalPaidFormatted' => Money::formatInr($totalPaid),
                'outstandingPaise' => $outstanding,
                'outstandingFormatted' => Money::formatInr($outstanding),
            ],
        ]);
    }

    public function receipt(Payment $payment): Response
    {
        $this->authorize('view', $payment);

        $payment->load(['member', 'membership']);
        $settings = SiteSetting::allAsMap();

        return Inertia::render('Shared/Receipt', [
            'payment' => $payment,
            'gym' => [
                'name' => $settings['gym_name'] ?? 'The Soul Train Gym & Spa',
                'logo_path' => $settings['logo_path'] ?? '/media/soul-train-logo.png',
                'location' => $settings['contact_location'] ?? 'Sector 20, Panchkula',
                'address' => $settings['contact_address'] ?? '',
                'phone' => $settings['contact_phone'] ?? '+91 97799 72899',
                'notice' => $settings['membership_notice'] ?? 'Membership is non-transferable and non-refundable.',
            ],
            'backUrl' => route('member.dashboard'),
        ]);
    }
}
