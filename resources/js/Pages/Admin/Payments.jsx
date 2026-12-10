import React, { useState } from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { CreditCard, Printer, Search } from 'lucide-react';

function makeKey() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return `pay-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function Payments({ payments, dueMemberships = [], today, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const { data, setData, post, processing, errors } = useForm({
        membership_id: dueMemberships[0]?.id ? String(dueMemberships[0].id) : '',
        amount_rupees: '',
        payment_method: 'cash',
        payment_date: today,
        reference_number: '',
        notes: '',
        idempotency_key: makeKey(),
    });

    const applyFilters = (next) => {
        router.get('/admin/payments', {
            method: next.method ?? filters.method,
            search: next.search ?? search,
        }, { preserveState: true, replace: true });
    };

    const submitPayment = (e) => {
        e.preventDefault();
        post('/admin/payments', {
            onSuccess: () => {
                setData((prev) => ({
                    ...prev,
                    amount_rupees: '',
                    reference_number: '',
                    notes: '',
                    idempotency_key: makeKey(),
                }));
            },
        });
    };

    return (
        <AdminLayout title="Fees & Payments">
            {dueMemberships.length > 0 && (
                <form onSubmit={submitPayment} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-emerald-600" />
                        Record Payment
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        <div className="lg:col-span-2">
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Member &amp; Plan *</label>
                            <select
                                value={data.membership_id}
                                onChange={(e) => setData('membership_id', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                {dueMemberships.map((ms) => (
                                    <option key={ms.id} value={String(ms.id)}>
                                        {ms.member?.full_name} ({ms.member?.member_code}) — {ms.plan_name} (Due: {ms.formatted_balance})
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
                                value={data.amount_rupees}
                                onChange={(e) => setData('amount_rupees', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            {errors.amount_rupees && <p className="text-xs text-red-600 mt-1">{errors.amount_rupees}</p>}
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Method</label>
                            <select
                                value={data.payment_method}
                                onChange={(e) => setData('payment_method', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="cash">Cash</option>
                                <option value="upi">UPI</option>
                                <option value="card">Card</option>
                                <option value="bank_transfer">Bank Transfer</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
                            <input
                                type="date"
                                required
                                value={data.payment_date}
                                onChange={(e) => setData('payment_date', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                    >
                        {processing ? 'Recording...' : 'Record Payment & Print Receipt'}
                    </button>
                </form>
            )}

            <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 justify-between">
                <select
                    value={filters.method}
                    onChange={(e) => applyFilters({ method: e.target.value })}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white w-full sm:w-48"
                >
                    <option value="all">All Payment Methods</option>
                    <option value="cash">Cash</option>
                    <option value="upi">UPI</option>
                    <option value="card">Card</option>
                    <option value="bank_transfer">Bank Transfer</option>
                </select>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        applyFilters({ search });
                    }}
                    className="flex gap-2"
                >
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search receipt #, member..."
                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm w-full sm:w-56"
                    />
                    <button
                        type="submit"
                        className="px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                        <Search className="w-3.5 h-3.5" />
                        Find
                    </button>
                </form>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                            <tr>
                                <th className="px-4 py-3">Receipt</th>
                                <th className="px-4 py-3">Member</th>
                                <th className="px-4 py-3">Plan</th>
                                <th className="px-4 py-3">Method</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3 text-right">Amount</th>
                                <th className="px-4 py-3 text-right">Print</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {payments.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                                        No payments recorded yet.
                                    </td>
                                </tr>
                            ) : (
                                payments.data.map((p) => (
                                    <tr key={p.id}>
                                        <td className="px-4 py-3 font-bold text-blue-600">
                                            <Link href={`/admin/receipts/${p.id}`} className="hover:underline">
                                                {p.receipt_number}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3">
                                            <Link href={`/admin/members/${p.member_id}`} className="font-semibold text-slate-900 hover:underline">
                                                {p.member?.full_name}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3 text-slate-600">{p.membership?.plan_name}</td>
                                        <td className="px-4 py-3">{p.method_label}</td>
                                        <td className="px-4 py-3 text-slate-600">{p.payment_date?.slice(0, 10)}</td>
                                        <td className="px-4 py-3 text-right font-bold text-emerald-700">{p.formatted_amount}</td>
                                        <td className="px-4 py-3 text-right">
                                            <Link
                                                href={`/admin/receipts/${p.id}`}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Printer className="w-3.5 h-3.5" />
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
