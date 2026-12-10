import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AttendanceCalendar from '../../Components/AttendanceCalendar';
import { Calendar, CreditCard, LogOut, Printer, UserCheck } from 'lucide-react';

export default function Portal({ member, currentMembership, attendanceCalendar, summary }) {
    const { site } = usePage().props;

    const handleMonthChange = (nextMonth) => {
        router.get('/member', { month: nextMonth }, { preserveScroll: true, preserveState: true });
    };

    return (
        <div className="min-h-screen bg-slate-100">
            <Head>
                <title>{`Member Portal — ${site?.gym_name || 'The Soul Train Gym & Spa'}`}</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <header className="bg-white border-b border-slate-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <img
                            src={site?.logo_path || '/media/soul-train-logo.png'}
                            alt={site?.gym_name || 'Soul Train'}
                            className="h-9 w-auto object-contain"
                        />
                        <div>
                            <div className="text-sm font-extrabold text-slate-900">{site?.gym_name || 'The Soul Train Gym & Spa'}</div>
                            <div className="text-[11px] text-slate-500">Member Portal</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/" className="text-xs font-semibold text-slate-600 hover:text-slate-900">
                            Website
                        </Link>
                        <Link
                            href="/member/logout"
                            method="post"
                            as="button"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            Sign Out
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
                {!member ? (
                    <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-600">
                        Your account is not linked to a gym member profile yet. Please contact the Sector 20 front desk.
                    </div>
                ) : (
                    <>
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase">
                                    <UserCheck className="w-4 h-4" />
                                    {member.member_code}
                                </div>
                                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                                    Welcome, {member.full_name}
                                </h1>
                                <p className="text-xs text-slate-500 mt-0.5">{member.phone}</p>
                            </div>
                            {currentMembership && (
                                <div className="rounded-xl bg-[#0f172a] text-white px-4 py-3 text-xs sm:text-sm border-l-4 border-blue-600">
                                    <div className="text-slate-400 text-[11px] uppercase font-semibold">Current Plan</div>
                                    <div className="font-bold text-base">{currentMembership.plan_name}</div>
                                    <div className="text-blue-300 text-xs mt-0.5">
                                        Valid: {currentMembership.start_date?.slice(0, 10)} → {currentMembership.expiry_date?.slice(0, 10)}
                                    </div>
                                </div>
                            )}
                        </div>

                        {summary && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                                    <div className="text-xs font-semibold text-slate-500">Total Membership Fee</div>
                                    <div className="text-2xl font-extrabold text-slate-900 mt-1">{summary.totalAgreedFormatted}</div>
                                </div>
                                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                                    <div className="text-xs font-semibold text-slate-500">Total Paid</div>
                                    <div className="text-2xl font-extrabold text-blue-700 mt-1">{summary.totalPaidFormatted}</div>
                                </div>
                                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                                    <div className="text-xs font-semibold text-slate-500">Outstanding Balance</div>
                                    <div className={`text-2xl font-extrabold mt-1 ${summary.outstandingPaise > 0 ? 'text-red-600' : 'text-slate-900'}`}>
                                        {summary.outstandingFormatted}
                                    </div>
                                </div>
                            </div>
                        )}

                        {attendanceCalendar && (
                            <AttendanceCalendar calendar={attendanceCalendar} onMonthChange={handleMonthChange} />
                        )}

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="px-5 py-4 border-b border-slate-100 font-bold text-sm text-slate-900 flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-blue-700" />
                                    Membership &amp; Renewal History
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {member.memberships?.length === 0 ? (
                                        <div className="p-6 text-center text-xs text-slate-500">No memberships recorded.</div>
                                    ) : (
                                        member.memberships.map((ms) => (
                                            <div key={ms.id} className="p-4 space-y-1.5">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-bold text-sm text-slate-900">{ms.plan_name}</span>
                                                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs font-semibold capitalize">
                                                        {ms.status}
                                                    </span>
                                                </div>
                                                <div className="text-xs text-slate-600">
                                                    {ms.start_date?.slice(0, 10)} to {ms.expiry_date?.slice(0, 10)}
                                                </div>
                                                <div className="text-xs text-slate-600">
                                                    Fee: <strong>{ms.formatted_agreed_fee}</strong> · Paid: <strong className="text-emerald-700">{ms.formatted_paid}</strong> · Balance: <strong className="text-red-600">{ms.formatted_balance}</strong>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="px-5 py-4 border-b border-slate-100 font-bold text-sm text-slate-900 flex items-center gap-2">
                                    <CreditCard className="w-4 h-4 text-emerald-600" />
                                    Payments &amp; Printable Receipts
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {member.payments?.length === 0 ? (
                                        <div className="p-6 text-center text-xs text-slate-500">No payments recorded yet.</div>
                                    ) : (
                                        member.payments.map((p) => (
                                            <div key={p.id} className="p-4 flex items-center justify-between gap-3">
                                                <div>
                                                    <div className="font-bold text-sm text-slate-900">{p.receipt_number}</div>
                                                    <div className="text-xs text-slate-500">
                                                        {p.payment_date?.slice(0, 10)} · {p.method_label}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold text-sm text-emerald-700">{p.formatted_amount}</span>
                                                    <Link
                                                        href={`/member/receipts/${p.id}`}
                                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                    >
                                                        <Printer className="w-3.5 h-3.5" />
                                                        Receipt
                                                    </Link>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
