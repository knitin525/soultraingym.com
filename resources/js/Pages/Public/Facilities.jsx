import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { Apple, Dumbbell, Music, Shield, Sparkles, Users } from 'lucide-react';

const iconMap = {
    dumbbell: Dumbbell,
    users: Users,
    music: Music,
    shield: Shield,
    apple: Apple,
    sparkles: Sparkles,
};

export default function Facilities({ content, programs = [], navItems = [], seo = {} }) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-400">
                        Facilities &amp; Programs
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
                        {content.programs_heading || 'Find your way to train'}
                    </h1>
                    {content.programs_intro && (
                        <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">{content.programs_intro}</p>
                    )}
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {programs.map((prog, idx) => {
                            const Icon = iconMap[prog.icon] || Dumbbell;
                            return (
                                <div
                                    key={prog.id}
                                    className="relative rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm flex flex-col justify-between"
                                >
                                    {prog.image_path && (
                                        <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                                            <img
                                                src={prog.image_path}
                                                alt={prog.name}
                                                className="w-full h-full object-cover"
                                            />
                                            <span className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-[#0f172a]/90 text-amber-400 flex items-center justify-center shadow">
                                                <Icon className="w-4 h-4" />
                                            </span>
                                            <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-white/90 text-slate-900 text-xs font-extrabold">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                        </div>
                                    )}
                                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                                        <div>
                                            {!prog.image_path && (
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                                                        <Icon className="w-6 h-6" />
                                                    </div>
                                                    <span className="text-2xl font-extrabold text-slate-200/80 select-none">
                                                        {String(idx + 1).padStart(2, '0')}
                                                    </span>
                                                </div>
                                            )}
                                            <h2 className="gym-heading text-xl font-bold mb-2">{prog.name}</h2>
                                            <p className="text-[15px] text-slate-600 leading-relaxed">{prog.summary}</p>
                                        </div>
                                        {prog.schedule_note && (
                                            <div className="mt-4 pt-3 border-t border-slate-100 text-sm font-semibold text-slate-500">
                                                {prog.schedule_note}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="rounded-2xl bg-white border border-slate-200 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h3 className="gym-heading text-xl font-extrabold">Want to try a session first?</h3>
                            <p className="text-sm sm:text-base text-slate-600 mt-1">
                                Book a free trial or ask our Sector 20 team about class schedules.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link href="/enquire?type=trial" className="btn-gym-primary px-5 py-2.5 text-sm font-semibold">
                                Book Free Trial
                            </Link>
                            <Link href="/plans" className="px-5 py-2.5 rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white text-sm font-semibold transition-colors">
                                View Plans
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
