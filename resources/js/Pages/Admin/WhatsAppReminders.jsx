import React from 'react';
import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { MessageSquare } from 'lucide-react';

function buildWhatsAppUrl(phone, text) {
    const digits = (phone || '').replace(/\D+/g, '');
    const normalized = digits.length === 10 ? `91${digits}` : digits;
    return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}

export default function WhatsAppReminders({ dueMemberships = [], expiringMemberships = [], gymName }) {
    return (
        <AdminLayout title="WhatsApp Reminders">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs sm:text-sm text-emerald-900">
                Staff-initiated reminders: clicking any button below opens WhatsApp with a pre-filled message for your front-desk team to review and send.
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 font-bold text-sm text-slate-900">
                        Pending Fee Balances ({dueMemberships.length})
                    </div>
                    <div className="divide-y divide-slate-100">
                        {dueMemberships.length === 0 ? (
                            <div className="p-6 text-center text-xs text-slate-500">No pending balances.</div>
                        ) : (
                            dueMemberships.map((m) => {
                                const msg = `Hello ${m.member?.full_name}, a gentle reminder from ${gymName} regarding your ${m.plan_name} membership balance of ${m.formatted_balance}. Thank you!`;
                                return (
                                    <div key={m.id} className="p-4 flex items-center justify-between gap-3">
                                        <div>
                                            <Link href={`/admin/members/${m.member_id}`} className="font-bold text-sm text-slate-900 hover:underline">
                                                {m.member?.full_name}
                                            </Link>
                                            <div className="text-xs text-slate-500">
                                                {m.member?.phone} · Due: <strong className="text-red-600">{m.formatted_balance}</strong>
                                            </div>
                                        </div>
                                        <a
                                            href={buildWhatsAppUrl(m.member?.phone, msg)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0"
                                        >
                                            <MessageSquare className="w-3.5 h-3.5" />
                                            Send WhatsApp
                                        </a>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 font-bold text-sm text-slate-900">
                        Expiring in Next 7 Days ({expiringMemberships.length})
                    </div>
                    <div className="divide-y divide-slate-100">
                        {expiringMemberships.length === 0 ? (
                            <div className="p-6 text-center text-xs text-slate-500">No upcoming expiries.</div>
                        ) : (
                            expiringMemberships.map((m) => {
                                const msg = `Hello ${m.member?.full_name}, your ${m.plan_name} membership at ${gymName} is expiring on ${m.expiry_date?.slice(0, 10)}. Visit the Sector 20 front desk to renew!`;
                                return (
                                    <div key={m.id} className="p-4 flex items-center justify-between gap-3">
                                        <div>
                                            <Link href={`/admin/members/${m.member_id}`} className="font-bold text-sm text-slate-900 hover:underline">
                                                {m.member?.full_name}
                                            </Link>
                                            <div className="text-xs text-slate-500">
                                                {m.member?.phone} · Expires: {m.expiry_date?.slice(0, 10)}
                                            </div>
                                        </div>
                                        <a
                                            href={buildWhatsAppUrl(m.member?.phone, msg)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold shrink-0"
                                        >
                                            <MessageSquare className="w-3.5 h-3.5" />
                                            Remind
                                        </a>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
