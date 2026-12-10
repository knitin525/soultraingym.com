import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';

export default function Contact({ content, programs = [], navItems = [], seo = {} }) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-400">
                        Visit &amp; Contact
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
                        {content.contact_heading || 'Visit the gym in Panchkula'}
                    </h1>
                    {content.contact_copy && (
                        <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">{content.contact_copy}</p>
                    )}
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-5 flex flex-col gap-5">
                        <div className="rounded-2xl bg-[#0f172a] text-white p-7 space-y-5 shadow-md">
                            <div className="flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Location</div>
                                    <div className="text-base font-bold text-white mt-0.5">
                                        {content.contact_location || 'Sector 20, Panchkula'}
                                    </div>
                                    {content.contact_address && (
                                        <div className="text-sm text-slate-300 mt-0.5">{content.contact_address}</div>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone</div>
                                    <a
                                        href={`tel:${(content.contact_phone || '+919779972899').replace(/\s+/g, '')}`}
                                        className="text-base font-bold text-white hover:text-blue-300 mt-0.5 inline-block"
                                    >
                                        {content.contact_phone || '+91 97799 72899'}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Availability</div>
                                    <div className="text-base font-bold text-white mt-0.5">
                                        {content.contact_availability || 'Open seven days a week'}
                                    </div>
                                    {content.contact_timings && (
                                        <div className="text-sm text-slate-300 mt-0.5">{content.contact_timings}</div>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 pt-2">
                                <a
                                    href={`tel:${(content.contact_phone || '+919779972899').replace(/\s+/g, '')}`}
                                    className="btn-gym-primary flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm"
                                >
                                    <Phone className="w-4 h-4" />
                                    Call Now
                                </a>
                                {content.google_maps_directions_url && (
                                    <a
                                        href={content.google_maps_directions_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-600 text-white hover:bg-slate-800 text-sm font-semibold transition-colors"
                                    >
                                        <MapPin className="w-4 h-4" />
                                        Directions
                                    </a>
                                )}
                                {content.contact_whatsapp && (
                                    <a
                                        href={`https://wa.me/${content.contact_whatsapp.replace(/\D+/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-slate-900 hover:bg-slate-100 text-sm font-semibold transition-colors"
                                    >
                                        WhatsApp Us
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
                            <h2 className="gym-heading text-lg font-extrabold">Ready to join or try a class?</h2>
                            <p className="text-sm text-slate-600">
                                Submit an online membership enquiry or book a free trial session with our Sector 20 team.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link href="/enquire" className="btn-gym-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">
                                    Membership Enquiry <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link href="/enquire?type=trial" className="px-5 py-2.5 rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white text-sm font-semibold transition-colors">
                                    Book Free Trial
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        {content.google_maps_embed_url && (
                            <div className="h-full min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                                <iframe
                                    title="The Soul Train Gym & Spa Location Map"
                                    src={content.google_maps_embed_url}
                                    className="w-full h-full min-h-[420px] border-0"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
