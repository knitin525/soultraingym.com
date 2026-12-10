import React from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import AboutShowcase from '../../Components/AboutShowcase';

export default function About({ content, aboutHighlights = [], programs = [], plans = [], navItems = [], seo = {} }) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16 border-b-4 border-amber-500">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400">About Us</span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">{content.about_heading || 'A closer look at Soul Train'}</h1>
                    <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">
                        {content.hero_brand_label || 'The Soul Train Gym & Spa'} — {content.contact_location || 'Sector 20, Panchkula'}
                    </p>
                </div>
            </section>

            <section className="bg-white border-b border-slate-200/80">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 md:py-16">
                    <AboutShowcase content={content} aboutHighlights={aboutHighlights} isAboutPage />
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
