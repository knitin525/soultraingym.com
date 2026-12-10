import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Printer } from 'lucide-react';

export default function Receipt({ payment, gym, backUrl = '/' }) {
    const ms = payment.membership;

    return (
        <div className="min-h-screen bg-slate-100 py-8 px-4">
            <Head>
                <title>{`Receipt ${payment.receipt_number} — ${gym.name}`}</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <div className="max-w-2xl mx-auto space-y-4">
                <div className="no-print flex items-center justify-between">
                    <Link
                        href={backUrl}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-900"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </Link>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer shadow-sm"
                    >
                        <Printer className="w-4 h-4" />
                        Print Receipt
                    </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
                        <div className="flex items-center gap-3">
                            <img
                                src={gym.logo_path || '/media/soul-train-logo.png'}
                                alt={gym.name}
                                className="h-12 w-auto object-contain"
                            />
                            <div>
                                <h1 className="text-xl font-extrabold text-slate-900">{gym.name}</h1>
                                <p className="text-xs text-slate-600">{gym.address || gym.location}</p>
                                <p className="text-xs text-slate-600">{gym.phone}</p>
                            </div>
                        </div>
                        <div className="sm:text-right">
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Payment Receipt</div>
                            <div className="text-lg font-extrabold text-red-600 mt-0.5">{payment.receipt_number}</div>
                            <div className="text-xs text-slate-500">Date: {payment.payment_date?.slice(0, 10)}</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="rounded-xl bg-slate-50 p-4 space-y-1">
                            <div className="text-xs font-bold uppercase text-slate-500">Received From</div>
                            <div className="font-bold text-slate-900">{payment.member?.full_name}</div>
                            <div className="text-xs text-slate-600">Member Code: {payment.member?.member_code}</div>
                            <div className="text-xs text-slate-600">Phone: {payment.member?.phone}</div>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-4 space-y-1">
                            <div className="text-xs font-bold uppercase text-slate-500">Membership Details</div>
                            <div className="font-bold text-slate-900">{ms?.plan_name}</div>
                            <div className="text-xs text-slate-600">
                                Period: {ms?.start_date?.slice(0, 10)} to {ms?.expiry_date?.slice(0, 10)}
                            </div>
                            <div className="text-xs text-slate-600">
                                Method: {payment.method_label} {payment.reference_number ? `(${payment.reference_number})` : ''}
                            </div>
                        </div>
                    </div>

                    <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Description</th>
                                    <th className="px-4 py-3 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr>
                                    <td className="px-4 py-3 font-medium text-slate-800">
                                        Payment received for {ms?.plan_name} membership
                                    </td>
                                    <td className="px-4 py-3 text-right font-extrabold text-emerald-700 text-base">
                                        {payment.formatted_amount}
                                    </td>
                                </tr>
                            </tbody>
                            <tfoot className="bg-slate-50 text-xs">
                                <tr>
                                    <td className="px-4 py-2 text-slate-600">Agreed Membership Fee</td>
                                    <td className="px-4 py-2 text-right font-semibold text-slate-900">{ms?.formatted_agreed_fee}</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-2 text-slate-600">Total Paid to Date</td>
                                    <td className="px-4 py-2 text-right font-semibold text-emerald-700">{ms?.formatted_paid}</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-2 font-bold text-slate-900">Outstanding Balance</td>
                                    <td className="px-4 py-2 text-right font-bold text-red-600">{ms?.formatted_balance}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    {gym.notice && (
                        <p className="text-[11px] text-slate-500 border-t border-slate-100 pt-4">
                            Note: {gym.notice}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
