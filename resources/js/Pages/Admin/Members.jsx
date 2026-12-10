import React, { useState } from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { Plus, Search, X } from 'lucide-react';

export default function Members({ members, plans = [], filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [showCreate, setShowCreate] = useState(
        typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('create') === '1'
    );

    const { data, setData, post, processing, errors, reset } = useForm({
        full_name: '',
        phone: '',
        email: '',
        membership_plan_id: plans[0]?.id ? String(plans[0].id) : '',
        start_date: new Date().toISOString().slice(0, 10),
        custom_fee_rupees: '',
        notes: '',
    });

    const applyFilters = (next) => {
        router.get('/admin/members', {
            status: next.status ?? filters.status,
            filter: next.filter ?? filters.filter,
            search: next.search ?? search,
        }, { preserveState: true, replace: true });
    };

    const submitCreate = (e) => {
        e.preventDefault();
        post('/admin/members', {
            onSuccess: () => {
                reset();
                setShowCreate(false);
            },
        });
    };

    return (
        <AdminLayout title="Members & Memberships">
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 justify-between">
                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={() => setShowCreate((v) => !v)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                        {showCreate ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        {showCreate ? 'Close' : 'Add Member'}
                    </button>

                    <select
                        value={filters.status}
                        onChange={(e) => applyFilters({ status: e.target.value })}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
                    >
                        <option value="active">Active Members</option>
                        <option value="archived">Archived</option>
                        <option value="all">All Statuses</option>
                    </select>

                    <select
                        value={filters.filter}
                        onChange={(e) => applyFilters({ filter: e.target.value })}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
                    >
                        <option value="all">All</option>
                        <option value="expiring">Expiring (7 Days)</option>
                        <option value="due">Due Balance</option>
                        <option value="new_month">Joined This Month</option>
                    </select>
                </div>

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
                        placeholder="Search code, name, phone..."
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

            {showCreate && (
                <form onSubmit={submitCreate} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <h2 className="text-sm font-bold text-slate-900">Register New Member</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                            <input
                                type="text"
                                required
                                value={data.full_name}
                                onChange={(e) => setData('full_name', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            {errors.full_name && <p className="text-xs text-red-600 mt-1">{errors.full_name}</p>}
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label>
                            <input
                                type="tel"
                                required
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Membership Plan</label>
                            <select
                                value={data.membership_plan_id}
                                onChange={(e) => setData('membership_plan_id', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="">No plan yet</option>
                                {plans.map((p) => (
                                    <option key={p.id} value={String(p.id)}>
                                        {p.name} ({p.formatted_price})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
                            <input
                                type="date"
                                value={data.start_date}
                                onChange={(e) => setData('start_date', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Custom Fee (₹, optional)</label>
                            <input
                                type="number"
                                min="0"
                                step="1"
                                value={data.custom_fee_rupees}
                                onChange={(e) => setData('custom_fee_rupees', e.target.value)}
                                placeholder="Leave blank for plan price"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-5 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold cursor-pointer"
                    >
                        {processing ? 'Saving...' : 'Create Member'}
                    </button>
                </form>
            )}

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                            <tr>
                                <th className="px-4 py-3">Member</th>
                                <th className="px-4 py-3">Current Plan</th>
                                <th className="px-4 py-3">Expiry</th>
                                <th className="px-4 py-3">Balance</th>
                                <th className="px-4 py-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {members.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                                        No members found.
                                    </td>
                                </tr>
                            ) : (
                                members.data.map((m) => (
                                    <tr key={m.id}>
                                        <td className="px-4 py-3">
                                            <Link href={`/admin/members/${m.id}`} className="font-bold text-blue-600 hover:underline block">
                                                {m.full_name}
                                            </Link>
                                            <span className="text-xs text-slate-500">{m.member_code} · {m.phone}</span>
                                        </td>
                                        <td className="px-4 py-3 text-slate-700">
                                            {m.latest_membership ? m.latest_membership.plan_name : 'No plan'}
                                        </td>
                                        <td className="px-4 py-3 text-slate-600">
                                            {m.latest_membership ? m.latest_membership.expiry_date?.slice(0, 10) : '—'}
                                        </td>
                                        <td className="px-4 py-3 font-semibold">
                                            {m.latest_membership ? (
                                                <span className={m.latest_membership.balance_paise > 0 ? 'text-red-600' : 'text-emerald-700'}>
                                                    {m.latest_membership.formatted_balance}
                                                </span>
                                            ) : '—'}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <Link
                                                href={`/admin/members/${m.id}`}
                                                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                Manage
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
