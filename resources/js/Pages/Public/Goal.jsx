import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import {
    Apple,
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Compass,
    HelpCircle,
    Sparkles,
} from 'lucide-react';

export default function Goal({
    content = {},
    goal,
    otherGoals = [],
    programs = [],
    navItems = [],
    seo = {},
}) {
    const enquiryUrl = `/enquire?goal=${encodeURIComponent(goal.slug)}`;
    const trialUrl = `/enquire?type=trial&goal=${encodeURIComponent(goal.slug)}`;

    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16 border-b-4 border-amber-500">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-5">
                    <Link
                        href="/#goal-selector"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to All Goals
                    </Link>

                    <div className="max-w-3xl space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
                            <Compass className="w-3.5 h-3.5" />
                            Your Training Goal
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                            {goal.title}
                        </h1>
                        <p className="text-base sm:text-xl text-slate-200 leading-relaxed">
                            {goal.opening}
                        </p>
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                            <Link
                                href={enquiryUrl}
                                className="btn-gym-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base"
                            >
                                {goal.cta_label || 'Enquire About This Goal'}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href={trialUrl}
                                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[10px] border border-slate-600 text-white hover:bg-slate-800 text-sm sm:text-base font-semibold transition-colors"
                            >
                                Book a Free Trial
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-7 space-y-8">
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                                    Relevant Soul Train Activities
                                </span>
                                <h2 className="gym-heading text-2xl sm:text-3xl font-extrabold mt-1">
                                    Ways to work toward {goal.title.toLowerCase()}
                                </h2>
                            </div>
                            <ul className="space-y-3.5">
                                {(goal.activities || []).map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200/80 p-4 text-sm sm:text-base text-slate-700 leading-relaxed"
                                    >
                                        <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                                    Starting Out
                                </span>
                                <h2 className="gym-heading text-2xl sm:text-3xl font-extrabold mt-1">
                                    What a beginner can expect
                                </h2>
                            </div>
                            <ul className="space-y-3">
                                {(goal.expectations || []).map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                                        <CheckCircle2 className="w-5 h-5 text-blue-900 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4">
                            <div className="flex items-center gap-2 text-blue-900">
                                <HelpCircle className="w-5 h-5 text-amber-500" />
                                <span className="text-xs font-bold uppercase tracking-wider">First Visit Checklist</span>
                            </div>
                            <h2 className="gym-heading text-xl sm:text-2xl font-extrabold">
                                Questions to ask on your first visit
                            </h2>
                            <ul className="space-y-3">
                                {(goal.questions || []).map((q, idx) => (
                                    <li
                                        key={idx}
                                        className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-sm text-slate-700 leading-relaxed"
                                    >
                                        {q}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-xs text-slate-500 leading-relaxed pt-1">
                                Specific membership options, schedules and support inclusions are confirmed directly by our Sector 20, Panchkula team.
                            </p>
                        </div>

                        {goal.show_nutrition_link && (
                            <div className="rounded-2xl bg-[#0f172a] text-white p-6 sm:p-7 space-y-3 shadow-md">
                                <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                                    <Apple className="w-4 h-4" />
                                    Everyday Nutrition
                                </div>
                                <h3 className="text-xl font-extrabold text-white">
                                    Looking for practical meal ideas?
                                </h3>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    Read our Nutrition Guide for simple Indian lunch plates using dal, chana, sabzi, fruit and roti, plus questions to bring to the gym.
                                </p>
                                <Link
                                    href="/nutrition-guide"
                                    className="btn-gym-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
                                >
                                    Read the Nutrition Guide
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        )}

                        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 space-y-3">
                            <h3 className="gym-heading text-lg font-extrabold">Ready to talk with the team?</h3>
                            <p className="text-sm text-slate-700">
                                Your selected goal ({goal.title}) is carried right into the enquiry form so our coaches know what fits your week.
                            </p>
                            <Link
                                href={enquiryUrl}
                                className="btn-gym-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm"
                            >
                                {goal.cta_label || 'Enquire About This Goal'}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {otherGoals.length > 0 && (
                <section className="py-10 bg-white border-t border-slate-200">
                    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-4">
                        <h2 className="gym-heading text-xl font-extrabold">Explore other fitness goals</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {otherGoals.map((other) => (
                                <Link
                                    key={other.slug}
                                    href={`/goals/${other.slug}`}
                                    className="rounded-xl border border-slate-200 bg-slate-50/70 hover:border-amber-400 hover:bg-white p-4 transition-colors flex items-center justify-between gap-3"
                                >
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">{other.title}</div>
                                        <div className="text-xs text-slate-600 mt-0.5 line-clamp-2">{other.card_summary}</div>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
