import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function About({ content, aboutHighlights = [], programs = [], plans = [], navItems = [], seo = {} }) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-400">About Us</span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">{content.about_heading || 'A closer look at Soul Train'}</h1>
                    <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">
                        {content.hero_brand_label || 'The Soul Train Gym & Spa'} — {content.contact_location || 'Sector 20, Panchkula'}
                    </p>
                </div>
            </section>

            <section className="bg-white border-b border-slate-200/80">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 md:py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <div className="lg:col-span-5">
                            {content.about_image_path ? (
                                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-2 shadow-lg">
                                    <img
                                        src={content.about_image_path}
                                        alt="Training at The Soul Train Gym & Spa"
                                        className="w-full h-[310px] sm:h-[380px] object-cover rounded-xl"
                                    />
                                </div>
                            ) : (
                                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 space-y-3">
                                    <div className="text-xs font-bold uppercase tracking-wider text-blue-900">Facility Highlights</div>
                                    {aboutHighlights.map((item, idx) => (
                                        <div key={idx} className="rounded-xl bg-white border border-slate-200 p-4 flex justify-between">
                                            <span className="text-sm text-slate-500">{item.label}</span>
                                            <span className="text-base font-bold text-slate-900">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="lg:col-span-7 space-y-5">
                            <h2 className="gym-heading text-2xl sm:text-3xl font-extrabold">
                                {content.about_heading || 'A closer look at Soul Train'}
                            </h2>
                            <p className="text-base sm:text-lg leading-relaxed text-slate-700">{content.about_body}</p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                                {aboutHighlights.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                        <div className="text-base font-extrabold text-blue-900">{item.value}</div>
                                        <div className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.label}</div>
                                    </div>
                                ))}
                                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                    <div className="text-base font-extrabold text-slate-900">Sector 20</div>
                                    <div className="text-xs sm:text-sm text-slate-600 mt-0.5">Panchkula</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 pt-2">
                                <Link href="/facilities" className="inline-flex items-center px-5 py-2.5 rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white text-sm font-semibold transition-colors">
                                    Explore Facilities &amp; Programs
                                </Link>
                                <Link href="/plans" className="btn-gym-primary inline-flex items-center px-5 py-2.5 text-sm font-semibold">
                                    View Membership Plans
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-200/80 bg-slate-50/50">
                    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x md:divide-slate-200">
                        <div>
                            <div className="text-2xl sm:text-3xl font-extrabold text-blue-900">12,000+</div>
                            <div className="text-xs sm:text-sm text-slate-500 mt-0.5">Sq. ft. rooftop facility</div>
                        </div>
                        <div className="md:px-6">
                            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">7 Days</div>
                            <div className="text-xs sm:text-sm text-slate-500 mt-0.5">Open every week</div>
                        </div>
                        <div className="md:px-6">
                            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{programs.length}</div>
                            <div className="text-xs sm:text-sm text-slate-500 mt-0.5">Core training programs</div>
                        </div>
                        <div className="md:pl-6">
                            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{plans.length}</div>
                            <div className="text-xs sm:text-sm text-slate-500 mt-0.5">Flexible membership plans</div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
