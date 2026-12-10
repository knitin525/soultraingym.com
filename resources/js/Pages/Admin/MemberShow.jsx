import React, { useState } from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import AttendanceCalendar from '../../Components/AttendanceCalendar';
import { ArrowLeft, CalendarCheck, CreditCard, KeyRound, Printer, RefreshCw } from 'lucide-react';

function makeIdempotencyKey() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return `pay-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function MemberShow({ member, plans = [], attendanceCalendar, today }) {
    const [activeMembershipId, setActiveMembershipId] = useState(
        member.memberships?.[0]?.id ? String(member.memberships[0].id) : ''
    );

    const profileForm = useForm({
        full_name: member.full_name || '',
        phone: member.phone || '',
        email: member.email || '',
        biometric_code: member.biometric_code || '',
        address: member.address || '',
        emergency_contact: member.emergency_contact || '',
        notes: member.notes || '',
        status: member.status || 'active',
    });

    const attendanceForm = useForm({
        attendance_date: today,
        status: 'present',
        check_in_time: '',
        notes: '',
    });

    const paymentForm = useForm({
        membership_id: activeMembershipId,
        amount_rupees: '',
        payment_method: 'cash',
        payment_date: today,
        reference_number: '',
        notes: '',
        idempotency_key: makeIdempotencyKey(),
    });

    const renewForm = useForm({
        membership_plan_id: plans[0]?.id ? String(plans[0].id) : '',
        start_date: today,
        custom_fee_rupees: '',
        notes: '',
    });

    const portalForm = useForm({
        email: member.user?.email || member.email || '',
        password: '',
    });

    const submitPayment = (e) => {
        e.preventDefault();
        paymentForm.post('/admin/payments', {
            preserveScroll: true,
            onSuccess: () => {
                paymentForm.setData({
                    ...paymentForm.data,
                    amount_rupees: '',
                    reference_number: '',
                    notes: '',
                    idempotency_key: makeIdempotencyKey(),
                });
            },
        });
    };

    return (
        <AdminLayout title={`${member.full_name} (${member.member_code})`}>
            <div>
                <Link href="/admin/members" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Members
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Left: Memberships & Payments */}
                <div className="lg:col-span-7 space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <h2 className="text-sm font-bold text-slate-900">Memberships (Historical Fee Snapshot)</h2>
                        {member.memberships?.length === 0 ? (
                            <p className="text-xs text-slate-500">No memberships assigned yet. Use the Renew / Assign Plan form.</p>
                        ) : (
                            <div className="space-y-3">
                                {member.memberships.map((ms) => (
                                    <div key={ms.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div>
                                                <span className="font-bold text-slate-900">{ms.plan_name}</span>
                                                <span className="ml-2 text-xs text-slate-500">
                                                    {ms.start_date?.slice(0, 10)} → {ms.expiry_date?.slice(0, 10)}
                                                </span>
                                            </div>
                                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs font-semibold capitalize">
                                                {ms.status}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-2 text-xs pt-1">
                                            <div className="bg-slate-50 rounded-lg p-2.5">
                                                <div className="text-slate-500">Agreed Fee</div>
                                                <div className="font-bold text-slate-900 mt-0.5">{ms.formatted_agreed_fee}</div>
                                            </div>
                                            <div className="bg-emerald-50 rounded-lg p-2.5">
                                                <div className="text-emerald-700">Paid</div>
                                                <div className="font-bold text-emerald-900 mt-0.5">{ms.formatted_paid}</div>
                                            </div>
                                            <div className="bg-red-50 rounded-lg p-2.5">
                                                <div className="text-red-700">Balance</div>
                                                <div className="font-bold text-red-900 mt-0.5">{ms.formatted_balance}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Record Payment */}
                    {member.memberships?.length > 0 && (
                        <form onSubmit={submitPayment} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                <CreditCard className="w-4 h-4 text-emerald-600" />
                                Record Payment &amp; Generate Receipt
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Membership</label>
                                    <select
                                        value={paymentForm.data.membership_id}
                                        onChange={(e) => {
                                            setActiveMembershipId(e.target.value);
                                            paymentForm.setData('membership_id', e.target.value);
                                        }}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                                    >
                                        {member.memberships.map((ms) => (
                                            <option key={ms.id} value={String(ms.id)}>
                                                {ms.plan_name} (Bal: {ms.formatted_balance})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Amount (₹) *</label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        step="1"
                                        value={paymentForm.data.amount_rupees}
                                        onChange={(e) => paymentForm.setData('amount_rupees', e.target.value)}
                                        placeholder="e.g. 5000"
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                    {paymentForm.errors.amount_rupees && (
                                        <p className="text-xs text-red-600 mt-1">{paymentForm.errors.amount_rupees}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Method</label>
                                    <select
                                        value={paymentForm.data.payment_method}
                                        onChange={(e) => paymentForm.setData('payment_method', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                                    >
                                        <option value="cash">Cash</option>
                                        <option value="upi">UPI</option>
                                        <option value="card">Card</option>
                                        <option value="bank_transfer">Bank Transfer</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={paymentForm.data.payment_date}
                                        onChange={(e) => paymentForm.setData('payment_date', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Reference / Transaction ID (optional)</label>
                                    <input
                                        type="text"
                                        value={paymentForm.data.reference_number}
                                        onChange={(e) => paymentForm.setData('reference_number', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={paymentForm.processing}
                                className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                            >
                                {paymentForm.processing ? 'Recording...' : 'Record Payment & View Receipt'}
                            </button>
                        </form>
                    )}

                    {/* Payment Receipts History */}
                    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                        <h2 className="text-sm font-bold text-slate-900">Receipts &amp; Payment History</h2>
                        {member.payments?.length === 0 ? (
                            <p className="text-xs text-slate-500">No payments recorded yet.</p>
                        ) : (
                            <div className="divide-y divide-slate-100">
                                {member.payments.map((p) => (
                                    <div key={p.id} className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                                        <div>
                                            <div className="font-bold text-slate-900">{p.receipt_number}</div>
                                            <div className="text-xs text-slate-500">
                                                {p.payment_date?.slice(0, 10)} · {p.method_label}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-emerald-700">{p.formatted_amount}</span>
                                            <Link
                                                href={`/admin/receipts/${p.id}`}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Printer className="w-3.5 h-3.5" />
                                                Receipt
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {attendanceCalendar && (
                        <AttendanceCalendar
                            calendar={attendanceCalendar}
                            onMonthChange={(nextMonth) =>
                                router.get(`/admin/members/${member.id}`, { month: nextMonth }, { preserveScroll: true, preserveState: true })
                            }
                        />
                    )}
                </div>

                {/* Right: Profile, Renew, Portal Access */}
                <div className="lg:col-span-5 space-y-5">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            renewForm.post(`/admin/members/${member.id}/renew`, { preserveScroll: true });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
                    >
                        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <RefreshCw className="w-4 h-4 text-blue-600" />
                            Assign / Renew Membership
                        </h2>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Plan</label>
                            <select
                                value={renewForm.data.membership_plan_id}
                                onChange={(e) => renewForm.setData('membership_plan_id', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                {plans.map((p) => (
                                    <option key={p.id} value={String(p.id)}>
                                        {p.name} ({p.formatted_price})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
                                <input
                                    type="date"
                                    required
                                    value={renewForm.data.start_date}
                                    onChange={(e) => renewForm.setData('start_date', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Custom Fee (₹)</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={renewForm.data.custom_fee_rupees}
                                    onChange={(e) => renewForm.setData('custom_fee_rupees', e.target.value)}
                                    placeholder="Plan price"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={renewForm.processing}
                            className="w-full py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                            Assign / Renew Plan
                        </button>
                    </form>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            portalForm.post(`/admin/members/${member.id}/portal-access`, {
                                preserveScroll: true,
                                onSuccess: () => portalForm.setData('password', ''),
                            });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
                    >
                        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <KeyRound className="w-4 h-4 text-amber-600" />
                            Member Portal Login Access
                        </h2>
                        <p className="text-xs text-slate-500">
                            {member.user ? 'Member portal account is active. You can update email or reset password below.' : 'Enable private portal access so this member can view their plan and receipts.'}
                        </p>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Portal Login Email</label>
                            <input
                                type="email"
                                required
                                value={portalForm.data.email}
                                onChange={(e) => portalForm.setData('email', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            {portalForm.errors.email && <p className="text-xs text-red-600 mt-1">{portalForm.errors.email}</p>}
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Set Password (min 8 chars)</label>
                            <input
                                type="password"
                                required
                                value={portalForm.data.password}
                                onChange={(e) => portalForm.setData('password', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            {portalForm.errors.password && <p className="text-xs text-red-600 mt-1">{portalForm.errors.password}</p>}
                        </div>
                        <button
                            type="submit"
                            disabled={portalForm.processing}
                            className="w-full py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                            Save Portal Credentials
                        </button>
                    </form>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            attendanceForm.post(`/admin/members/${member.id}/attendance`, {
                                preserveScroll: true,
                                onSuccess: () => attendanceForm.setData('notes', ''),
                            });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
                    >
                        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <CalendarCheck className="w-4 h-4 text-blue-700" />
                            Mark Attendance (Desk / Punch Override)
                        </h2>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
                                <input
                                    type="date"
                                    required
                                    value={attendanceForm.data.attendance_date}
                                    onChange={(e) => attendanceForm.setData('attendance_date', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                                <select
                                    value={attendanceForm.data.status}
                                    onChange={(e) => attendanceForm.setData('status', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                >
                                    <option value="present">Present</option>
                                    <option value="absent">Absent</option>
                                    <option value="leave">Leave / Holiday</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Check-in Time (optional)</label>
                                <input
                                    type="time"
                                    value={attendanceForm.data.check_in_time}
                                    onChange={(e) => attendanceForm.setData('check_in_time', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Note (optional)</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Morning batch"
                                    value={attendanceForm.data.notes}
                                    onChange={(e) => attendanceForm.setData('notes', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={attendanceForm.processing}
                            className="w-full py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                            Save Attendance
                        </button>
                    </form>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            profileForm.patch(`/admin/members/${member.id}`, { preserveScroll: true });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
                    >
                        <h2 className="text-sm font-bold text-slate-900">Member Profile &amp; Punch ID</h2>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                required
                                value={profileForm.data.full_name}
                                onChange={(e) => profileForm.setData('full_name', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Biometric / Punch Machine ID (optional)</label>
                            <input
                                type="text"
                                placeholder={`Defaults to ${member.member_code} if empty`}
                                value={profileForm.data.biometric_code}
                                onChange={(e) => profileForm.setData('biometric_code', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            {profileForm.errors.biometric_code && (
                                <p className="text-xs text-red-600 mt-1">{profileForm.errors.biometric_code}</p>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                                <input
                                    type="text"
                                    required
                                    value={profileForm.data.phone}
                                    onChange={(e) => profileForm.setData('phone', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                                <select
                                    value={profileForm.data.status}
                                    onChange={(e) => profileForm.setData('status', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                                >
                                    <option value="active">Active</option>
                                    <option value="archived">Archived</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
                            <textarea
                                rows={2}
                                value={profileForm.data.notes}
                                onChange={(e) => profileForm.setData('notes', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={profileForm.processing}
                            className="w-full py-2 rounded-lg bg-red-600 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                            Update Profile
                        </button>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
