import React from 'react';
import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import {
    AlertCircle,
    Bell,
    Calendar,
    CreditCard,
    Inbox,
    MessageSquare,
    Palette,
    TrendingUp,
    UserPlus,
    Users,
} from 'lucide-react';

export default function Dashboard({
    metrics,
    upcomingExpiries = [],
    dueMemberships = [],
    recentTransactions = [],
    recentInquiries = [],
}) {
    const kpiCards = [
        {
            label: 'Total Members',
            value: metrics.totalMembers,
            sub: `${metrics.activeMembers} active`,
            subColor: 'text-emerald-600',
            href: '/admin/members?status=active',
            icon: Users,
            iconBg: 'bg-blue-50 text-blue-600',
        },
        {
            label: 'New (This Month)',
            value: metrics.newThisMonth,
            sub: metrics.monthLabel,
            subColor: 'text-slate-500',
            href: '/admin/members?filter=new_month',
            icon: UserPlus,
            iconBg: 'bg-cyan-50 text-cyan-600',
        },
        {
            label: 'Fees Collected',
            value: metrics.feesCollectedFormatted,
            sub: 'All payments',
            subColor: 'text-emerald-600',
            href: '/admin/payments',
            icon: CreditCard,
            iconBg: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: 'Pending Fees',
            value: metrics.pendingFeesFormatted,
            valueColor: 'text-red-600',
            sub: 'Due balance',
            subColor: 'text-slate-500',
            href: '/admin/members?filter=due',
            icon: AlertCircle,
            iconBg: 'bg-red-50 text-red-600',
        },
        {
            label: 'Monthly Revenue',
            value: metrics.monthlyRevenueFormatted,
            sub: metrics.shortMonthLabel,
            subColor: 'text-slate-500',
            href: '/admin/payments',
            icon: TrendingUp,
            iconBg: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: 'Upcoming Expiry (7d)',
            value: metrics.upcomingExpiryCount,
            sub: 'View list',
            subColor: 'text-blue-600',
            href: '/admin/members?filter=expiring',
            icon: Calendar,
            iconBg: 'bg-amber-50 text-amber-600',
        },
        {
            label: "Today's Due",
            value: metrics.todaysDueCount,
            sub: 'Send reminders',
            subColor: 'text-blue-600',
            href: '/admin/whatsapp',
            icon: Bell,
            iconBg: 'bg-amber-50 text-amber-600',
        },
        {
            label: 'New Inquiries',
            value: metrics.newInquiriesCount,
            sub: 'Review',
            subColor: 'text-blue-600',
            href: '/admin/enquiries?status=open',
            icon: Inbox,
            iconBg: 'bg-blue-50 text-blue-600',
        },
    ];

    return (
        <AdminLayout title="Dashboard Overview" newInquiriesCount={metrics.newInquiriesCount}>
            {/* Quick Action Pills */}
            <div className="flex flex-wrap gap-2.5">
                <Link
                    href="/admin/members?create=1"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold shadow-sm"
                >
                    <UserPlus className="w-4 h-4" />
                    Add Member
                </Link>
                <Link
                    href="/admin/payments"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm"
                >
                    <CreditCard className="w-4 h-4" />
                    Record Payment
                </Link>
                <Link
                    href="/admin/whatsapp"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs sm:text-sm font-semibold"
                >
                    <MessageSquare className="w-4 h-4" />
                    WhatsApp Reminders
                </Link>
                <Link
                    href="/admin/enquiries"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 text-xs sm:text-sm font-semibold"
                >
                    <Inbox className="w-4 h-4" />
                    Inquiries ({metrics.newInquiriesCount})
                </Link>
                <Link
                    href="/admin/appearance"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 text-xs sm:text-sm font-semibold"
                >
                    <Palette className="w-4 h-4" />
                    Customize Site
                </Link>
            </div>

            {/* 8 KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpiCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <Link
                            key={card.label}
                            href={card.href}
                            className="bg-white rounded-xl border border-slate-200/90 p-5 shadow-sm hover:shadow-md transition-shadow flex items-start justify-between gap-3"
                        >
                            <div>
                                <div className="text-xs font-medium text-slate-500">{card.label}</div>
                                <div className={`text-2xl font-extrabold mt-1 ${card.valueColor || 'text-slate-900'}`}>
                                    {card.value}
                                </div>
                                <div className={`text-xs font-medium mt-1 ${card.subColor}`}>{card.sub}</div>
                            </div>
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${card.iconBg}`}>
                                <Icon className="w-5 h-5" />
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* 2x2 Operational Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Upcoming Membership Expiry */}
                <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-amber-500" />
                            Upcoming Membership Expiry (Next 7 Days)
                        </h2>
                        <Link href="/admin/members?filter=expiring" className="text-xs font-semibold text-blue-600 hover:underline">
                            View All
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
                                <tr>
                                    <th className="px-5 py-2.5">Member</th>
                                    <th className="px-4 py-2.5">Plan</th>
                                    <th className="px-4 py-2.5">Expires</th>
                                    <th className="px-5 py-2.5 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {upcomingExpiries.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-6 text-center text-xs text-slate-500">
                                            No memberships expiring in the next 7 days.
                                        </td>
                                    </tr>
                                ) : (
                                    upcomingExpiries.map((m) => (
                                        <tr key={m.id}>
                                            <td className="px-5 py-3">
                                                <Link href={`/admin/members/${m.member_id}`} className="font-semibold text-blue-600 hover:underline block">
                                                    {m.member?.full_name}
                                                </Link>
                                                <span className="text-[11px] text-slate-500">{m.member?.member_code}</span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-700">{m.plan_name}</td>
                                            <td className="px-4 py-3">
                                                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-xs font-semibold">
                                                    {m.expiry_date?.slice(0, 10)}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3 text-right">
                                                <Link
                                                    href={`/admin/members/${m.member_id}`}
                                                    className="px-2.5 py-1 rounded border border-blue-600 text-blue-600 text-xs font-semibold hover:bg-blue-50"
                                                >
                                                    Renew
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Today's Due Payments */}
                <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            Due Balances
                        </h2>
                        <Link href="/admin/whatsapp" className="text-xs font-semibold text-blue-600 hover:underline">
                            WhatsApp Center
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
                                <tr>
                                    <th className="px-5 py-2.5">Member</th>
                                    <th className="px-4 py-2.5">Pending</th>
                                    <th className="px-5 py-2.5 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {dueMemberships.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="px-5 py-6 text-center text-xs text-slate-500">
                                            No pending balances right now.
                                        </td>
                                    </tr>
                                ) : (
                                    dueMemberships.map((m) => (
                                        <tr key={m.id}>
                                            <td className="px-5 py-3">
                                                <Link href={`/admin/members/${m.member_id}`} className="font-semibold text-blue-600 hover:underline block">
                                                    {m.member?.full_name}
                                                </Link>
                                                <span className="text-[11px] text-slate-500">{m.member?.phone}</span>
                                            </td>
                                            <td className="px-4 py-3 font-bold text-red-600">{m.formatted_balance}</td>
                                            <td className="px-5 py-3 text-right">
                                                <Link
                                                    href={`/admin/members/${m.member_id}`}
                                                    className="px-2.5 py-1 rounded border border-emerald-600 text-emerald-700 text-xs font-semibold hover:bg-emerald-50"
                                                >
                                                    Collect
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900">Recent Transactions</h2>
                        <Link href="/admin/payments" className="text-xs font-semibold text-blue-600 hover:underline">
                            All Payments
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
                                <tr>
                                    <th className="px-5 py-2.5">Receipt</th>
                                    <th className="px-4 py-2.5">Member</th>
                                    <th className="px-4 py-2.5">Method</th>
                                    <th className="px-4 py-2.5">Date</th>
                                    <th className="px-5 py-2.5 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {recentTransactions.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-6 text-center text-xs text-slate-500">
                                            No payments recorded yet.
                                        </td>
                                    </tr>
                                ) : (
                                    recentTransactions.map((p) => (
                                        <tr key={p.id}>
                                            <td className="px-5 py-3">
                                                <Link href={`/admin/receipts/${p.id}`} className="font-semibold text-blue-600 hover:underline">
                                                    {p.receipt_number}
                                                </Link>
                                            </td>
                                            <td className="px-4 py-3 text-slate-800">{p.member?.full_name}</td>
                                            <td className="px-4 py-3">
                                                <span className="px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-xs font-medium">
                                                    {p.method_label}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-600">{p.payment_date?.slice(0, 10)}</td>
                                            <td className="px-5 py-3 text-right font-bold text-emerald-700">{p.formatted_amount}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Inquiries */}
                <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900">Recent Inquiries</h2>
                        <Link href="/admin/enquiries" className="text-xs font-semibold text-blue-600 hover:underline">
                            Manage
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {recentInquiries.length === 0 ? (
                            <div className="px-5 py-6 text-center text-xs text-slate-500">
                                No enquiries received yet.
                            </div>
                        ) : (
                            recentInquiries.map((inq) => (
                                <div key={inq.id} className="px-5 py-3 flex items-center justify-between gap-3">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-sm text-slate-900">{inq.name}</span>
                                            <span className="px-2 py-0.5 rounded bg-slate-700 text-white text-[10px] font-semibold capitalize">
                                                {inq.enquiry_type}
                                            </span>
                                        </div>
                                        <div className="text-xs text-slate-500 mt-0.5">
                                            {inq.phone} {inq.plan ? `· ${inq.plan.name}` : ''}
                                        </div>
                                    </div>
                                    <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[11px] font-semibold capitalize">
                                        {inq.status.replace('_', ' ')}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
