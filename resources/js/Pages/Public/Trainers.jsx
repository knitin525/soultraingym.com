import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { UserCircle } from 'lucide-react';

export default function Trainers({ content, trainers = [], programs = [], navItems = [], seo = {} }) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-400">
                        Coaching Team
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
                        {content.trainers_heading || 'Meet our trainers'}
                    </h1>
                    {content.trainers_intro && (
                        <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">{content.trainers_intro}</p>
                    )}
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    {trainers.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-4">
                            <UserCircle className="w-12 h-12 text-blue-900 mx-auto" />
                            <h2 className="gym-heading text-xl font-bold">Trainer profiles coming soon</h2>
                            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto">
                                Visit our Sector 20, Panchkula facility or book a free trial to meet our strength, dance and combat coaches in person.
                            </p>
                            <Link href="/enquire?type=trial" className="btn-gym-primary inline-flex px-5 py-2.5 text-sm font-semibold">
                                Book Free Trial
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {trainers.map((trainer) => (
                                <div key={trainer.id} className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
                                    {trainer.photo_path ? (
                                        <img src={trainer.photo_path} alt={trainer.name} className="w-full h-64 object-cover" />
                                    ) : (
                                        <div className="w-full h-44 bg-slate-100 flex items-center justify-center text-slate-400">
                                            <UserCircle className="w-16 h-16" />
                                        </div>
                                    )}
                                    <div className="p-6">
                                        <h2 className="gym-heading text-xl font-bold">{trainer.name}</h2>
                                        <div className="text-xs font-bold text-blue-900 uppercase tracking-wide mt-1">
                                            {trainer.specialty}
                                        </div>
                                        {trainer.bio && (
                                            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">{trainer.bio}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
