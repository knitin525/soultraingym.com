import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import BeforeAfterSlider from '../../Components/BeforeAfterSlider';
import { ArrowRight, Award, Calendar, ShieldCheck } from 'lucide-react';

function formatStoryDate(val) {
    if (!val) return '';
    const d = String(val).slice(0, 10);
    const parsed = new Date(`${d}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return d;
    return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function BeforeAfter({
    content = {},
    stories = [],
    programs = [],
    navItems = [],
    seo = {},
}) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16 border-b-4 border-blue-700">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Member Stories
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                        {content.stories_heading || 'Before & After Member Stories'}
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                        {content.stories_intro || 'Genuine member progress shared with recorded member consent and admin approval.'}
                    </p>
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    {stories.length === 0 ? (
                        <div className="max-w-2xl mx-auto rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 text-center space-y-4 shadow-sm">
                            <Award className="w-10 h-10 text-blue-700 mx-auto" />
                            <h2 className="gym-heading text-2xl font-extrabold">
                                Real stories are published only with consent
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                We never publish placeholder transformations. Genuine member Before &amp; After stories appear here once a member records consent and the admin team approves publication.
                            </p>
                            <div className="pt-2">
                                <Link
                                    href="/enquire"
                                    className="btn-gym-primary inline-flex items-center gap-2 px-6 py-3 text-sm"
                                >
                                    Start Your Routine
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {stories.map((story) => {
                                const beforeFormatted = formatStoryDate(story.before_date);
                                const afterFormatted = formatStoryDate(story.after_date);

                                return (
                                    <article
                                        key={story.id}
                                        className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5 flex flex-col justify-between"
                                    >
                                        <div className="space-y-4">
                                            <BeforeAfterSlider
                                                beforeImage={story.before_image_path}
                                                afterImage={story.after_image_path}
                                                beforeDate={story.before_date}
                                                afterDate={story.after_date}
                                                memberName={story.member_name}
                                            />

                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                {story.milestone && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold">
                                                        <Award className="w-3.5 h-3.5 text-blue-700" />
                                                        {story.milestone}
                                                    </span>
                                                )}
                                                {(beforeFormatted || afterFormatted) && (
                                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                                        <Calendar className="w-3.5 h-3.5 text-blue-900" />
                                                        {beforeFormatted && afterFormatted
                                                            ? `${beforeFormatted} → ${afterFormatted}`
                                                            : beforeFormatted || afterFormatted}
                                                    </span>
                                                )}
                                            </div>

                                            <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                                                “{story.quote}”
                                            </blockquote>
                                        </div>

                                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                                            <div>
                                                <div className="font-bold text-slate-900 text-sm">{story.member_name}</div>
                                                {story.since_label && (
                                                    <div className="text-xs text-slate-500">{story.since_label}</div>
                                                )}
                                            </div>
                                            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                                                Consent Verified
                                            </span>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
