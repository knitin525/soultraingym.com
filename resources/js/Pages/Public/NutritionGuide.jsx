import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { Apple, ArrowRight, BookOpen, Info } from 'lucide-react';

export default function NutritionGuide({
    content = {},
    nutritionArticles = [],
    programs = [],
    navItems = [],
    seo = {},
}) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16 border-b-4 border-amber-500">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
                        <Apple className="w-3.5 h-3.5" />
                        Nutrition Guide
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl">
                        {content.nutrition_heading || 'Everyday Nutrition Guide'}
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                        {content.nutrition_intro || 'Practical, general food ideas using familiar Indian kitchen staples, aligned with WHO India’s Healthy Diet guidance.'}
                    </p>
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {nutritionArticles.map((article, idx) => (
                            <article
                                key={article.slug || idx}
                                className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-4"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                                            Article 0{idx + 1}
                                        </span>
                                        <BookOpen className="w-4 h-4 text-amber-500" />
                                    </div>
                                    <h2 className="gym-heading text-xl sm:text-2xl font-extrabold leading-snug">
                                        {article.title}
                                    </h2>
                                    {article.summary && (
                                        <p className="text-sm font-medium text-slate-600 border-l-2 border-amber-400 pl-3">
                                            {article.summary}
                                        </p>
                                    )}
                                    <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                                        {(article.paragraphs || []).map((para, pIdx) => (
                                            <p key={pIdx}>{para}</p>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
                        <div className="flex items-start gap-3.5 max-w-3xl">
                            <Info className="w-5 h-5 text-blue-900 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <div className="text-sm font-bold text-slate-900">Source &amp; General Guidance Note</div>
                                <p className="text-sm text-slate-700 leading-relaxed">
                                    {content.nutrition_source_note || 'General guidance adapted from World Health Organization (WHO) India Healthy Diet recommendations. For personal medical or clinical nutrition advice, please consult a qualified doctor or registered dietitian.'}
                                </p>
                            </div>
                        </div>
                        <Link
                            href="/enquire?goal=manage-my-weight"
                            className="btn-gym-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm shrink-0"
                        >
                            Ask Our Team
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
