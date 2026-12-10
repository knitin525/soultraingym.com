<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Membership;
use App\Models\Payment;
use App\Models\SiteSetting;
use App\Support\Money;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class PaymentController extends Controller
{
    public function index(Request $request): Response
    {
        $method = $request->query('method', 'all');
        $search = trim((string) $request->query('search', ''));

        $query = Payment::query()->with(['member', 'membership'])->orderByDesc('payment_date')->orderByDesc('id');

        if ($method !== 'all') {
            $query->where('payment_method', $method);
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('receipt_number', 'like', "%{$search}%")
                    ->orWhereHas('member', function ($mq) use ($search) {
                        $mq->where('full_name', 'like', "%{$search}%")
                            ->orWhere('member_code', 'like', "%{$search}%");
                    });
            });
        }

        $dueMemberships = Membership::query()
            ->with('member')
            ->where('status', 'active')
            ->whereColumn('paid_paise', '<', 'agreed_fee_paise')
            ->orderBy('expiry_date')
            ->get();

        return Inertia::render('Admin/Payments', [
            'payments' => $query->paginate(20)->withQueryString(),
            'dueMemberships' => $dueMemberships,
            'today' => Carbon::now('Asia/Kolkata')->toDateString(),
            'filters' => [
                'method' => $method,
                'search' => $search,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'membership_id' => ['required', 'integer', 'exists:memberships,id'],
            'amount_rupees' => ['required', 'numeric', 'min:1'],
            'payment_method' => ['required', 'in:cash,upi,card,bank_transfer'],
            'payment_date' => ['required', 'date'],
            'reference_number' => ['nullable', 'string', 'max:100'],
            'notes' => ['nullable', 'string', 'max:500'],
            'idempotency_key' => ['required', 'string', 'max:100'],
        ]);

        $amountPaise = Money::rupeesToPaise($validated['amount_rupees']);

        $result = DB::transaction(function () use ($validated, $amountPaise) {
            $existing = Payment::query()
                ->where('idempotency_key', $validated['idempotency_key'])
                ->first();

            if ($existing) {
                return ['payment' => $existing, 'duplicate' => true];
            }

            $membership = Membership::query()->lockForUpdate()->findOrFail($validated['membership_id']);
            $balance = max(0, (int) $membership->agreed_fee_paise - (int) $membership->paid_paise);

            if ($amountPaise > $balance) {
                return ['error' => 'Payment amount exceeds remaining balance of ' . Money::formatInr($balance) . '.'];
            }

            $payment = Payment::query()->create([
                'membership_id' => $membership->id,
                'member_id' => $membership->member_id,
                'receipt_number' => Payment::generateNextReceiptNumber(),
                'amount_paise' => $amountPaise,
                'payment_method' => $validated['payment_method'],
                'payment_date' => $validated['payment_date'],
                'reference_number' => $validated['reference_number'] ?? null,
                'notes' => $validated['notes'] ?? null,
                'idempotency_key' => $validated['idempotency_key'],
                'recorded_by' => Auth::id(),
            ]);

            $membership->update([
                'paid_paise' => (int) $membership->paid_paise + $amountPaise,
            ]);

            return ['payment' => $payment, 'duplicate' => false];
        });

        if (isset($result['error'])) {
            return back()->withErrors(['amount_rupees' => $result['error']]);
        }

        $payment = $result['payment'];
        $msg = $result['duplicate']
            ? "Duplicate submission ignored. Showing existing receipt {$payment->receipt_number}."
            : "Payment recorded. Receipt {$payment->receipt_number} generated.";

        return redirect()->route('admin.receipts.show', $payment->id)
            ->with('success', $msg);
    }

    public function receipt(Payment $payment): Response
    {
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
            'backUrl' => route('admin.payments.index'),
        ]);
    }

    public function whatsapp(): Response
    {
        $now = Carbon::now('Asia/Kolkata');
        $today = $now->toDateString();
        $sevenDaysLater = $now->copy()->addDays(7)->toDateString();

        $dueMemberships = Membership::query()
            ->with('member')
            ->where('status', 'active')
            ->whereColumn('paid_paise', '<', 'agreed_fee_paise')
            ->orderBy('expiry_date')
            ->get();

        $expiringMemberships = Membership::query()
            ->with('member')
            ->where('status', 'active')
            ->whereBetween('expiry_date', [$today, $sevenDaysLater])
            ->orderBy('expiry_date')
            ->get();

        return Inertia::render('Admin/WhatsAppReminders', [
            'dueMemberships' => $dueMemberships,
            'expiringMemberships' => $expiringMemberships,
            'gymName' => SiteSetting::getValue('gym_name', 'The Soul Train Gym & Spa'),
        ]);
    }
}
