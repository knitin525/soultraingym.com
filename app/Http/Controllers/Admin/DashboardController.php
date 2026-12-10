<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Enquiry;
use App\Models\Member;
use App\Models\Membership;
use App\Models\Payment;
use App\Support\Money;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $now = Carbon::now('Asia/Kolkata');
        $today = $now->toDateString();
        $monthStart = $now->copy()->startOfMonth()->toDateString();
        $monthEnd = $now->copy()->endOfMonth()->toDateString();
        $sevenDaysLater = $now->copy()->addDays(7)->toDateString();

        $totalMembers = Member::query()->count();
        $activeMembers = Member::query()->where('status', 'active')->count();
        $newThisMonth = Member::query()
            ->whereBetween('joined_at', [$monthStart, $monthEnd])
            ->count();

        $feesCollectedPaise = (int) Payment::query()->sum('amount_paise');
        $monthlyRevenuePaise = (int) Payment::query()
            ->whereBetween('payment_date', [$monthStart, $monthEnd])
            ->sum('amount_paise');

        $activeMemberships = Membership::query()
            ->with('member')
            ->where('status', 'active')
            ->get();

        $pendingFeesPaise = (int) $activeMemberships->sum(fn (Membership $m) => $m->balance_paise);

        $upcomingExpiriesQuery = Membership::query()
            ->with('member')
            ->where('status', 'active')
            ->whereBetween('expiry_date', [$today, $sevenDaysLater])
            ->orderBy('expiry_date');

        $upcomingExpiryCount = (clone $upcomingExpiriesQuery)->count();
        $upcomingExpiries = $upcomingExpiriesQuery->limit(5)->get();

        $dueMemberships = $activeMemberships
            ->filter(fn (Membership $m) => $m->balance_paise > 0)
            ->sortByDesc('balance_paise')
            ->values();

        $todaysDueCount = $dueMemberships->count();

        $newInquiriesCount = Enquiry::query()
            ->whereIn('status', ['new', 'trial_pending'])
            ->count();

        $recentTransactions = Payment::query()
            ->with('member')
            ->orderByDesc('payment_date')
            ->orderByDesc('id')
            ->limit(6)
            ->get();

        $recentInquiries = Enquiry::query()
            ->with('plan')
            ->orderByDesc('id')
            ->limit(6)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'metrics' => [
                'totalMembers' => $totalMembers,
                'activeMembers' => $activeMembers,
                'newThisMonth' => $newThisMonth,
                'monthLabel' => $now->format('F Y'),
                'shortMonthLabel' => $now->format('M Y'),
                'feesCollectedPaise' => $feesCollectedPaise,
                'feesCollectedFormatted' => Money::formatInr($feesCollectedPaise, true),
                'pendingFeesPaise' => $pendingFeesPaise,
                'pendingFeesFormatted' => Money::formatInr($pendingFeesPaise, true),
                'monthlyRevenuePaise' => $monthlyRevenuePaise,
                'monthlyRevenueFormatted' => Money::formatInr($monthlyRevenuePaise, true),
                'upcomingExpiryCount' => $upcomingExpiryCount,
                'todaysDueCount' => $todaysDueCount,
                'newInquiriesCount' => $newInquiriesCount,
            ],
            'upcomingExpiries' => $upcomingExpiries,
            'dueMemberships' => $dueMemberships->take(5)->values(),
            'recentTransactions' => $recentTransactions,
            'recentInquiries' => $recentInquiries,
        ]);
    }
}
