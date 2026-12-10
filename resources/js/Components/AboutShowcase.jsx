import React from 'react';
import { Link } from '@inertiajs/react';
import { Building2, Dumbbell, Users } from 'lucide-react';

const highlightIcons = [Building2, Dumbbell, Users];

export default function AboutShowcase({
    content = {},
    aboutHighlights = [],
    isAboutPage = false,
}) {
    const hasFounderCard = Boolean(content.founder_message || content.founder_name || content.founder_image_path);
    const hasApprovedAboutPhoto = Boolean(content.about_image_path && String(content.about_image_approved) === '1');
    const founderParagraphs = String(content.founder_message || '')
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);

    const highlights = aboutHighlights.length > 0
        ? aboutHighlights
        : [
              {
                  label: 'Open Rooftop Training',
                  value: '12,000+ sq. ft. Rooftop',
                  description: 'Experience fitness under the open sky on our spacious Sector 20 rooftop turf and conditioning floor.',
              },
              {
                  label: 'Modern Equipment & Studios',
                  value: 'Strength, Dance & Combat',
                  description: 'Well-maintained strength machines, free weights, cardio zone, group fitness studio and spa recovery.',
              },
              {
                  label: 'All Age Groups Welcome',
                  value: 'Open 7 Days a Week',
                  description: 'Supportive coaching for beginners, regular lifters, dance batches and 40+ group fitness sessions.',
              },
          ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                {hasFounderCard ? (
                    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.2)]">
                        {content.founder_image_path && (
                            <div className="bg-slate-100">
                                <img
                                    src={content.founder_image_path}
                                    alt={content.founder_name || 'Soul Train Founder'}
                                    className="w-full h-auto block"
                                />
                            </div>
                        )}
                        <div className="bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#1e3a8a] text-white px-6 sm:px-7 py-6 sm:py-7">
                            <span className="inline-block mb-3.5 px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                                {content.founder_badge || 'Founder Message'}
                            </span>
                            {founderParagraphs.length > 0 && (
                                <div className="space-y-3 text-sm sm:text-[15px] text-slate-100 leading-relaxed">
                                    {founderParagraphs.map((para, idx) => (
                                        <p key={idx}>{para}</p>
                                    ))}
                                </div>
                            )}
                            {(content.founder_name || content.founder_title) && (
                                <div className="mt-5 pt-4 border-t border-white/15">
                                    {content.founder_name && (
                                        <div className="font-extrabold text-base text-blue-300">{content.founder_name}</div>
                                    )}
                                    {content.founder_title && (
                                        <div className="text-xs text-slate-300 mt-0.5">{content.founder_title}</div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ) : hasApprovedAboutPhoto ? (
                    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-2 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.16)]">
                        <img
                            src={content.about_image_path}
                            alt="Training at The Soul Train Gym & Spa"
                            className="w-full h-[310px] sm:h-[360px] object-cover rounded-xl"
                        />
                    </div>
                ) : null}
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
                <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold uppercase tracking-wider">
                        About Us
                    </span>
                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold leading-tight">
                        {content.about_heading || 'A closer look at Soul Train'}
                    </h2>
                    <div className="w-16 h-1 bg-blue-900 rounded-full" />
                    <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--gym-text)' }}>
                        {content.about_body}
                    </p>
                </div>

                <div className="space-y-3.5 pt-1">
                    {highlights.map((item, idx) => {
                        const Icon = highlightIcons[idx % highlightIcons.length];
                        return (
                            <div
                                key={idx}
                                className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-5 flex items-start gap-4"
                            >
                                <div className="w-11 h-11 rounded-xl bg-blue-950/5 text-blue-900 border border-blue-900/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="space-y-0.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="gym-heading text-base sm:text-lg font-extrabold">{item.label}</h3>
                                        {item.value && (
                                            <span className="text-xs font-bold text-blue-900 bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 rounded-full">
                                                {item.value}
                                            </span>
                                        )}
                                    </div>
                                    {item.description && (
                                        <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {hasFounderCard && hasApprovedAboutPhoto && (
                    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-1.5 shadow-sm">
                        <img
                            src={content.about_image_path}
                            alt="Open-sky rooftop conditioning at The Soul Train Gym & Spa"
                            className="w-full h-44 sm:h-52 object-cover rounded-xl"
                        />
                    </div>
                )}

                <div className="pt-1 flex flex-wrap gap-3">
                    {isAboutPage ? (
                        <>
                            <Link
                                href="/facilities"
                                className="inline-flex items-center px-5 py-2.5 rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white text-sm font-semibold transition-colors"
                            >
                                Explore Facilities &amp; Programs
                            </Link>
                            <Link href="/plans" className="btn-gym-primary inline-flex items-center px-5 py-2.5 text-sm font-semibold">
                                View Membership Plans
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm sm:text-base font-semibold rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                            >
                                More About Us
                            </Link>
                            <Link
                                href="/facilities"
                                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm sm:text-base font-semibold rounded-[10px] border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
                            >
                                Explore Facilities &amp; Programs
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
