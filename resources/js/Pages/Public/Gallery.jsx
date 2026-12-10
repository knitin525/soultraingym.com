import React from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import { ArrowRight, Camera } from 'lucide-react';

export default function Gallery({ content, galleryItems = [], programs = [], navItems = [], seo = {} }) {
    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-400">
                            Gallery &amp; Instagram
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
                            {content.gallery_heading || 'Inside Soul Train'}
                        </h1>
                        {content.gallery_copy && (
                            <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">{content.gallery_copy}</p>
                        )}
                    </div>
                    {content.instagram_url && (
                        <a
                            href={content.instagram_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shrink-0 transition-colors"
                        >
                            <Camera className="w-4 h-4" />
                            {content.gallery_instagram_cta || 'View @thesoultraingym on Instagram'}
                        </a>
                    )}
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    {galleryItems.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
                            <Camera className="w-10 h-10 text-blue-900 mx-auto" />
                            <p className="text-base text-slate-600 max-w-lg mx-auto">
                                Follow <span className="font-semibold text-slate-900">@thesoultraingym</span> on Instagram for rooftop training updates, dance batches and community sessions.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {galleryItems.map((item) => (
                                <div key={item.id} className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                                    {item.image_path ? (
                                        <img
                                            src={item.image_path}
                                            alt={item.alt_text || item.title || 'Soul Train Gym'}
                                            className="w-full h-64 object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-52 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 flex flex-col justify-between">
                                            <Camera className="w-7 h-7 text-blue-400" />
                                            <div>
                                                <div className="font-bold text-base">{item.title || 'Instagram Post'}</div>
                                                {item.instagram_url && (
                                                    <a
                                                        href={item.instagram_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1 text-xs text-blue-300 hover:underline mt-2"
                                                    >
                                                        Open on Instagram <ArrowRight className="w-3.5 h-3.5" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {(item.caption || item.instagram_url) && (
                                        <div className="p-4 flex items-center justify-between gap-3">
                                            <span className="text-sm text-slate-700">{item.caption || item.title}</span>
                                            {item.instagram_url && item.image_path && (
                                                <a
                                                    href={item.instagram_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs font-semibold text-blue-900 hover:underline shrink-0"
                                                >
                                                    View Post
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
