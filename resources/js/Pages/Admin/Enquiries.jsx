import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { Check, Search, UserCheck } from 'lucide-react';

export default function Enquiries({ enquiries, plans = [], filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [editingId, setEditingId] = useState(null);
    const [editStatus, setEditStatus] = useState('');
    const [editNotes, setEditNotes] = useState('');

    const applyFilters = (next) => {
        router.get('/admin/enquiries', {
            status: next.status ?? filters.status,
            type: next.type ?? filters.type,
            search: next.search ?? search,
        }, { preserveState: true, replace: true });
    };

    const startEdit = (enq) => {
        setEditingId(enq.id);
        setEditStatus(enq.status);
        setEditNotes(enq.follow_up_notes || '');
    };

    const saveEdit = (id) => {
        router.patch(`/admin/enquiries/${id}`, {
            status: editStatus,
            follow_up_notes: editNotes,
        }, {
            preserveScroll: true,
            onSuccess: () => setEditingId(null),
        });
    };

    const convertEnquiry = (enq) => {
        router.post(`/admin/enquiries/${enq.id}/convert`, {
            membership_plan_id: enq.membership_plan_id,
        });
    };

    return (
        <AdminLayout title="Enquiries Inbox">
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 justify-between">
                <div className="flex flex-wrap gap-2">
                    <select
                        value={filters.status}
                        onChange={(e) => applyFilters({ status: e.target.value })}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
                    >
                        <option value="all">All Statuses</option>
                        <option value="open">Open / Pending</option>
                        <option value="new">New</option>
                        <option value="trial_pending">Trial Pending</option>
                        <option value="trial_confirmed">Trial Confirmed</option>
                        <option value="contacted">Contacted</option>
                        <option value="converted">Converted</option>
                        <option value="closed">Closed</option>
                    </select>
                    <select
                        value={filters.type}
                        onChange={(e) => applyFilters({ type: e.target.value })}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
                    >
                        <option value="all">All Types</option>
                        <option value="membership">Membership</option>
                        <option value="trial">Free Trial</option>
                        <option value="general">General</option>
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
                        placeholder="Search name, phone..."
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
                                <th className="px-4 py-3">Visitor</th>
                                <th className="px-4 py-3">Type / Goal / Plan</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Status &amp; Notes</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {enquiries.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                                        No enquiries found matching your filters.
                                    </td>
                                </tr>
                            ) : (
                                enquiries.data.map((enq) => (
                                    <tr key={enq.id} className="align-top">
                                        <td className="px-4 py-3.5">
                                            <div className="font-bold text-slate-900">{enq.name}</div>
                                            <div className="text-xs text-slate-600">{enq.phone}</div>
                                            {enq.email && <div className="text-xs text-slate-500">{enq.email}</div>}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <span className="inline-block px-2 py-0.5 rounded bg-slate-800 text-white text-[11px] font-semibold capitalize">
                                                    {enq.enquiry_type}
                                                </span>
                                                {enq.goal && (
                                                    <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-slate-900 border border-amber-300 text-[11px] font-semibold">
                                                        Goal: {enq.goal}
                                                    </span>
                                                )}
                                            </div>
                                            {enq.plan && (
                                                <div className="text-xs font-semibold text-red-700 mt-1">
                                                    {enq.plan.name} ({enq.plan.formatted_price})
                                                </div>
                                            )}
                                            {enq.program_interest && (
                                                <div className="text-xs text-slate-600 mt-1">{enq.program_interest}</div>
                                            )}
                                            {enq.preferred_date && (
                                                <div className="text-xs text-amber-700 mt-1">Trial: {enq.preferred_date.slice(0, 10)}</div>
                                            )}
                                            {enq.message && (
                                                <div className="text-xs text-slate-500 mt-1 max-w-xs">{enq.message}</div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5 text-xs text-slate-600">
                                            {enq.created_at?.slice(0, 10)}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            {editingId === enq.id ? (
                                                <div className="space-y-2 max-w-xs">
                                                    <select
                                                        value={editStatus}
                                                        onChange={(e) => setEditStatus(e.target.value)}
                                                        className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                                                    >
                                                        <option value="new">New</option>
                                                        <option value="contacted">Contacted</option>
                                                        <option value="trial_pending">Trial Pending</option>
                                                        <option value="trial_confirmed">Trial Confirmed</option>
                                                        <option value="closed">Closed</option>
                                                    </select>
                                                    <textarea
                                                        rows={2}
                                                        value={editNotes}
                                                        onChange={(e) => setEditNotes(e.target.value)}
                                                        placeholder="Follow-up notes..."
                                                        className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                                                    />
                                                    <div className="flex gap-1.5">
                                                        <button
                                                            type="button"
                                                            onClick={() => saveEdit(enq.id)}
                                                            className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                                                        >
                                                            Save
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setEditingId(null)}
                                                            className="px-2.5 py-1 rounded border border-slate-300 text-xs cursor-pointer"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div>
                                                    <span className="inline-block px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 text-[11px] font-semibold capitalize">
                                                        {enq.status.replace('_', ' ')}
                                                    </span>
                                                    {enq.follow_up_notes && (
                                                        <p className="text-xs text-slate-600 mt-1 max-w-xs">{enq.follow_up_notes}</p>
                                                    )}
                                                    <button
                                                        type="button"
                                                        onClick={() => startEdit(enq)}
                                                        className="block text-[11px] text-blue-600 hover:underline mt-1 cursor-pointer"
                                                    >
                                                        Update status / notes
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5 text-right space-y-1.5">
                                            {enq.converted_member_id ? (
                                                <Link
                                                    href={`/admin/members/${enq.converted_member_id}`}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold"
                                                >
                                                    <UserCheck className="w-3.5 h-3.5" />
                                                    Open Member ({enq.converted_member?.member_code || 'View'})
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => convertEnquiry(enq)}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                    Convert to Member
                                                </button>
                                            )}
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
