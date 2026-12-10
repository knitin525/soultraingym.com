import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { CheckCircle2 } from 'lucide-react';

export default function Plans({ content, plans = [], programs = [], navItems = [], seo = {} }) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-400">
                        Membership Plans
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
                        {content.memberships_heading || 'Choose your membership'}
                    </h1>
                    {content.memberships_intro && (
                        <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">{content.memberships_intro}</p>
                    )}
                </div>
            </section>

            <section className="py-12 md:py-16 bg-slate-100/80">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                        {plans.map((plan) => (
                            <div
                                key={plan.id}
                                className={`relative rounded-2xl bg-white p-7 flex flex-col justify-between transition-shadow ${
                                    plan.is_popular
                                        ? 'border-2 border-red-600 shadow-xl'
                                        : 'border border-slate-200 shadow-sm'
                                }`}
                            >
                                {plan.is_popular && (
                                    <span className="absolute -top-3.5 right-5 px-3.5 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wide shadow">
                                        Most Popular
                                    </span>
                                )}

                                <div>
                                    <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                                        {plan.duration_label}
                                    </div>
                                    <h2 className="gym-heading text-2xl font-extrabold mt-1">{plan.name}</h2>
                                    <div className="mt-3 flex items-baseline gap-1.5">
                                        <span className="text-4xl font-extrabold text-slate-900">{plan.formatted_price}</span>
                                        <span className="text-sm sm:text-base text-slate-500">/ {plan.duration_label}</span>
                                    </div>
                                    {plan.description && (
                                        <p className="text-[15px] text-slate-600 mt-3">{plan.description}</p>
                                    )}

                                    <ul className="mt-5 space-y-2.5 text-[15px] text-slate-700">
                                        {(plan.inclusions || []).map((inc, i) => (
                                            <li key={i} className="flex items-start gap-2.5">
                                                <CheckCircle2 className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                                                <span>{inc}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {plan.support_note && (
                                        <div className="mt-4 rounded-lg bg-blue-50 border border-blue-200/80 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900">
                                            {plan.support_note}
                                        </div>
                                    )}
                                </div>

                                <Link
                                    href={`/enquire?plan=${plan.id}`}
                                    className={`mt-6 w-full py-3 px-4 text-center text-sm sm:text-base font-semibold rounded-[10px] transition-colors ${
                                        plan.is_popular
                                            ? 'btn-gym-primary'
                                            : 'border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
                                    }`}
                                >
                                    Select Plan
                                </Link>
                            </div>
                        ))}
                    </div>

                    {content.membership_notice && (
                        <div className="mt-6 rounded-xl bg-white border border-slate-200 px-5 py-4 text-sm sm:text-base text-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <span>
                                <strong className="text-slate-900">Notice:</strong> {content.membership_notice}
                            </span>
                            <Link href="/enquire?type=trial" className="text-sm font-semibold text-blue-900 hover:underline shrink-0">
                                Prefer a free trial first?
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
