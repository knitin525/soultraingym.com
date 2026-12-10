import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { Plus, Trash2 } from 'lucide-react';

export default function Plans({ plans = [] }) {
    const [editingPlan, setEditingPlan] = useState(null);

    const createForm = useForm({
        name: '',
        duration_months: 1,
        duration_label: '1 month',
        price_rupees: '',
        description: '',
        inclusions: ['Gym access throughout the week'],
        support_note: '',
        is_popular: false,
        is_active: true,
        sort_order: plans.length + 1,
    });

    const editForm = useForm({
        name: '',
        duration_months: 1,
        duration_label: '',
        price_rupees: '',
        description: '',
        inclusions: [],
        support_note: '',
        is_popular: false,
        is_active: true,
        sort_order: 0,
    });

    const startEdit = (plan) => {
        setEditingPlan(plan.id);
        editForm.setData({
            name: plan.name,
            duration_months: plan.duration_months,
            duration_label: plan.duration_label,
            price_rupees: String(Math.round(plan.price_paise / 100)),
            description: plan.description || '',
            inclusions: plan.inclusions || [],
            support_note: plan.support_note || '',
            is_popular: Boolean(plan.is_popular),
            is_active: Boolean(plan.is_active),
            sort_order: plan.sort_order || 0,
        });
    };

    const submitEdit = (e, id) => {
        e.preventDefault();
        editForm.put(`/admin/plans/${id}`, {
            preserveScroll: true,
            onSuccess: () => setEditingPlan(null),
        });
    };

    return (
        <AdminLayout title="Membership Plans">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700">
                Updating a public plan price or inclusions updates the website immediately while preserving agreed fees and inclusions on existing member records.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {plans.map((plan) => (
                    <div key={plan.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                        {editingPlan === plan.id ? (
                            <form onSubmit={(e) => submitEdit(e, plan.id)} className="space-y-3">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Plan Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={editForm.data.name}
                                        onChange={(e) => editForm.setData('name', e.target.value)}
                                        className="w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">Months</label>
                                        <input
                                            type="number"
                                            min="1"
                                            required
                                            value={editForm.data.duration_months}
                                            onChange={(e) => editForm.setData('duration_months', Number(e.target.value))}
                                            className="w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">Label</label>
                                        <input
                                            type="text"
                                            required
                                            value={editForm.data.duration_label}
                                            onChange={(e) => editForm.setData('duration_label', e.target.value)}
                                            className="w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Price (₹)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        required
                                        value={editForm.data.price_rupees}
                                        onChange={(e) => editForm.setData('price_rupees', e.target.value)}
                                        className="w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Inclusions (one per line)</label>
                                    <textarea
                                        rows={3}
                                        value={(editForm.data.inclusions || []).join('\n')}
                                        onChange={(e) => editForm.setData('inclusions', e.target.value.split('\n'))}
                                        className="w-full rounded border border-slate-300 px-3 py-1.5 text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Support Note (optional)</label>
                                    <input
                                        type="text"
                                        value={editForm.data.support_note}
                                        onChange={(e) => editForm.setData('support_note', e.target.value)}
                                        className="w-full rounded border border-slate-300 px-3 py-1.5 text-xs"
                                    />
                                </div>
                                <div className="flex items-center gap-4 text-xs">
                                    <label className="flex items-center gap-1.5">
                                        <input
                                            type="checkbox"
                                            checked={editForm.data.is_popular}
                                            onChange={(e) => editForm.setData('is_popular', e.target.checked)}
                                        />
                                        Most Popular
                                    </label>
                                    <label className="flex items-center gap-1.5">
                                        <input
                                            type="checkbox"
                                            checked={editForm.data.is_active}
                                            onChange={(e) => editForm.setData('is_active', e.target.checked)}
                                        />
                                        Active
                                    </label>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        disabled={editForm.processing}
                                        className="px-3 py-1.5 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                                    >
                                        Save Plan
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setEditingPlan(null)}
                                        className="px-3 py-1.5 rounded border border-slate-300 text-xs cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <div className="text-xs font-semibold uppercase text-slate-500">{plan.duration_label}</div>
                                        <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                                    </div>
                                    {plan.is_popular && (
                                        <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">
                                            POPULAR
                                        </span>
                                    )}
                                </div>
                                <div className="text-2xl font-extrabold text-slate-900">{plan.formatted_price}</div>
                                <ul className="space-y-1 text-xs text-slate-600">
                                    {(plan.inclusions || []).map((inc, i) => (
                                        <li key={i}>• {inc}</li>
                                    ))}
                                </ul>
                                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                                    <button
                                        type="button"
                                        onClick={() => startEdit(plan)}
                                        className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                                    >
                                        Edit Plan
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/plans/${plan.id}`)}
                                        className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                                        title="Delete plan"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    createForm.post('/admin/plans', { onSuccess: () => createForm.reset() });
                }}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4"
            >
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-red-600" />
                    Add New Membership Plan
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                        type="text"
                        required
                        placeholder="Plan Name"
                        value={createForm.data.name}
                        onChange={(e) => createForm.setData('name', e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                        type="number"
                        required
                        min="1"
                        placeholder="Months"
                        value={createForm.data.duration_months}
                        onChange={(e) => createForm.setData('duration_months', Number(e.target.value))}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                        type="text"
                        required
                        placeholder="Label (e.g. 1 month)"
                        value={createForm.data.duration_label}
                        onChange={(e) => createForm.setData('duration_label', e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                        type="number"
                        required
                        min="0"
                        placeholder="Price (₹)"
                        value={createForm.data.price_rupees}
                        onChange={(e) => createForm.setData('price_rupees', e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>
                <button
                    type="submit"
                    disabled={createForm.processing}
                    className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                    Create Plan
                </button>
            </form>
        </AdminLayout>
    );
}
