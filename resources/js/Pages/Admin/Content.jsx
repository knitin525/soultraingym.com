import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { Eye, EyeOff, Plus, Trash2 } from 'lucide-react';

export default function Content({
    settings,
    aboutHighlights = [],
    programs = [],
    trainers = [],
    galleryItems = [],
    stories = [],
}) {
    const [tab, setTab] = useState('copy');

    const copyForm = useForm({
        hero_brand_label: settings.hero_brand_label || '',
        hero_headline: settings.hero_headline || '',
        hero_subheadline: settings.hero_subheadline || '',
        hero_primary_cta: settings.hero_primary_cta || '',
        hero_secondary_cta: settings.hero_secondary_cta || '',
        hero_image: null,
        remove_hero_image: false,
        about_heading: settings.about_heading || '',
        about_body: settings.about_body || '',
        about_image: null,
        remove_about_image: false,
        about_highlights: aboutHighlights,
        programs_heading: settings.programs_heading || '',
        programs_intro: settings.programs_intro || '',
        memberships_heading: settings.memberships_heading || '',
        memberships_intro: settings.memberships_intro || '',
        membership_notice: settings.membership_notice || '',
        trainers_heading: settings.trainers_heading || '',
        trainers_intro: settings.trainers_intro || '',
        gallery_heading: settings.gallery_heading || '',
        gallery_copy: settings.gallery_copy || '',
        gallery_instagram_cta: settings.gallery_instagram_cta || '',
        instagram_url: settings.instagram_url || '',
        stories_heading: settings.stories_heading || '',
        stories_intro: settings.stories_intro || '',
        contact_heading: settings.contact_heading || '',
        contact_copy: settings.contact_copy || '',
        contact_location: settings.contact_location || '',
        contact_phone: settings.contact_phone || '',
        contact_availability: settings.contact_availability || '',
        contact_address: settings.contact_address || '',
        contact_email: settings.contact_email || '',
        contact_whatsapp: settings.contact_whatsapp || '',
        contact_timings: settings.contact_timings || '',
        google_maps_embed_url: settings.google_maps_embed_url || '',
        google_maps_directions_url: settings.google_maps_directions_url || '',
        footer_about: settings.footer_about || '',
        footer_copyright: settings.footer_copyright || '',
    });

    const progForm = useForm({
        name: '',
        category: 'fitness',
        summary: '',
        schedule_note: '',
        icon: 'dumbbell',
        is_published: true,
        sort_order: programs.length + 1,
    });

    const trainerForm = useForm({
        name: '',
        specialty: '',
        bio: '',
        photo: null,
        is_published: true,
        sort_order: trainers.length + 1,
    });

    const galleryForm = useForm({
        title: '',
        caption: '',
        alt_text: '',
        media_type: 'image',
        image: null,
        instagram_url: '',
        is_published: true,
        sort_order: galleryItems.length + 1,
    });

    const storyForm = useForm({
        member_name: '',
        since_label: '',
        quote: '',
        rating: 5,
        is_published: true,
        sort_order: stories.length + 1,
    });

    const tabs = [
        { id: 'copy', label: 'Hero, About & Contact' },
        { id: 'programs', label: `Programs (${programs.length})` },
        { id: 'trainers', label: `Trainers (${trainers.length})` },
        { id: 'gallery', label: `Gallery (${galleryItems.length})` },
        { id: 'stories', label: `Stories (${stories.length})` },
    ];

    return (
        <AdminLayout title="Website Content">
            <div className="flex flex-wrap gap-2">
                {tabs.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => setTab(t.id)}
                        className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
                            tab === t.id
                                ? 'bg-red-600 text-white'
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {tab === 'copy' && (
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        copyForm.post('/admin/content/copy', { forceFormData: true, preserveScroll: true });
                    }}
                    className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6"
                >
                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Hero Section</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Brand Label</label>
                                <input
                                    type="text"
                                    value={copyForm.data.hero_brand_label}
                                    onChange={(e) => copyForm.setData('hero_brand_label', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Headline</label>
                                <input
                                    type="text"
                                    value={copyForm.data.hero_headline}
                                    onChange={(e) => copyForm.setData('hero_headline', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Supporting Copy</label>
                                <textarea
                                    rows={2}
                                    value={copyForm.data.hero_subheadline}
                                    onChange={(e) => copyForm.setData('hero_subheadline', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Primary CTA</label>
                                <input
                                    type="text"
                                    value={copyForm.data.hero_primary_cta}
                                    onChange={(e) => copyForm.setData('hero_primary_cta', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Secondary CTA</label>
                                <input
                                    type="text"
                                    value={copyForm.data.hero_secondary_cta}
                                    onChange={(e) => copyForm.setData('hero_secondary_cta', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Hero Photograph (JPG/PNG/WebP)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => copyForm.setData('hero_image', e.target.files[0] || null)}
                                    className="text-xs"
                                />
                                {settings.hero_image_path && (
                                    <label className="inline-flex items-center gap-1.5 ml-4 text-xs text-red-600">
                                        <input
                                            type="checkbox"
                                            checked={copyForm.data.remove_hero_image}
                                            onChange={(e) => copyForm.setData('remove_hero_image', e.target.checked)}
                                        />
                                        Remove current hero image
                                    </label>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">About &amp; Section Headings</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">About Heading</label>
                                <input
                                    type="text"
                                    value={copyForm.data.about_heading}
                                    onChange={(e) => copyForm.setData('about_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Programs Heading</label>
                                <input
                                    type="text"
                                    value={copyForm.data.programs_heading}
                                    onChange={(e) => copyForm.setData('programs_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-slate-700 mb-1">About Body</label>
                                <textarea
                                    rows={3}
                                    value={copyForm.data.about_body}
                                    onChange={(e) => copyForm.setData('about_body', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Memberships Heading</label>
                                <input
                                    type="text"
                                    value={copyForm.data.memberships_heading}
                                    onChange={(e) => copyForm.setData('memberships_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Gallery Heading</label>
                                <input
                                    type="text"
                                    value={copyForm.data.gallery_heading}
                                    onChange={(e) => copyForm.setData('gallery_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Membership Notice</label>
                                <input
                                    type="text"
                                    value={copyForm.data.membership_notice}
                                    onChange={(e) => copyForm.setData('membership_notice', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Visit, Contact &amp; Footer</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Heading</label>
                                <input
                                    type="text"
                                    value={copyForm.data.contact_heading}
                                    onChange={(e) => copyForm.setData('contact_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={copyForm.data.contact_location}
                                    onChange={(e) => copyForm.setData('contact_location', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                                <input
                                    type="text"
                                    value={copyForm.data.contact_phone}
                                    onChange={(e) => copyForm.setData('contact_phone', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Availability</label>
                                <input
                                    type="text"
                                    value={copyForm.data.contact_availability}
                                    onChange={(e) => copyForm.setData('contact_availability', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Verified Street Address (optional)</label>
                                <input
                                    type="text"
                                    value={copyForm.data.contact_address}
                                    onChange={(e) => copyForm.setData('contact_address', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Verified Daily Timings (optional)</label>
                                <input
                                    type="text"
                                    value={copyForm.data.contact_timings}
                                    onChange={(e) => copyForm.setData('contact_timings', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Instagram URL</label>
                                <input
                                    type="url"
                                    value={copyForm.data.instagram_url}
                                    onChange={(e) => copyForm.setData('instagram_url', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Footer Copyright</label>
                                <input
                                    type="text"
                                    value={copyForm.data.footer_copyright}
                                    onChange={(e) => copyForm.setData('footer_copyright', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={copyForm.processing}
                        className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
                    >
                        {copyForm.processing ? 'Saving...' : 'Save Website Content'}
                    </button>
                </form>
            )}

            {tab === 'programs' && (
                <div className="space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                        {programs.map((prog) => (
                            <div key={prog.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <div className="font-bold text-sm text-slate-900">{prog.name}</div>
                                    <div className="text-xs text-slate-600">{prog.summary}</div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            router.put(`/admin/content/programs/${prog.id}`, {
                                                ...prog,
                                                is_published: !prog.is_published,
                                            }, { preserveScroll: true })
                                        }
                                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                                            prog.is_published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                                        }`}
                                    >
                                        {prog.is_published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                                        {prog.is_published ? 'Published' : 'Hidden'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/content/programs/${prog.id}`)}
                                        className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            progForm.post('/admin/content/programs', { onSuccess: () => progForm.reset('name', 'summary', 'schedule_note') });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
                    >
                        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <Plus className="w-4 h-4 text-red-600" />
                            Add Program / Facility
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                                type="text"
                                required
                                placeholder="Program Name"
                                value={progForm.data.name}
                                onChange={(e) => progForm.setData('name', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <select
                                value={progForm.data.category}
                                onChange={(e) => progForm.setData('category', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="fitness">Fitness</option>
                                <option value="combat">Combat</option>
                                <option value="wellness">Wellness / Nutrition</option>
                                <option value="facility">Facility</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Schedule note (optional)"
                                value={progForm.data.schedule_note}
                                onChange={(e) => progForm.setData('schedule_note', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <textarea
                            rows={2}
                            required
                            placeholder="Description..."
                            value={progForm.data.summary}
                            onChange={(e) => progForm.setData('summary', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                        <button type="submit" className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">
                            Add Program
                        </button>
                    </form>
                </div>
            )}

            {tab === 'trainers' && (
                <div className="space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                        {trainers.length === 0 ? (
                            <div className="p-6 text-center text-xs text-slate-500">
                                No trainers added yet. The Trainers section stays hidden on the website until at least one trainer is published.
                            </div>
                        ) : (
                            trainers.map((t) => (
                                <div key={t.id} className="p-4 flex items-center justify-between gap-3">
                                    <div>
                                        <div className="font-bold text-sm text-slate-900">{t.name}</div>
                                        <div className="text-xs text-red-600">{t.specialty}</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.post(`/admin/content/trainers/${t.id}`, {
                                                    ...t,
                                                    is_published: !t.is_published,
                                                }, { preserveScroll: true })
                                            }
                                            className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                                                t.is_published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                                            }`}
                                        >
                                            {t.is_published ? 'Published' : 'Hidden'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => router.delete(`/admin/content/trainers/${t.id}`)}
                                            className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            trainerForm.post('/admin/content/trainers', {
                                forceFormData: true,
                                onSuccess: () => trainerForm.reset('name', 'specialty', 'bio', 'photo'),
                            });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
                    >
                        <h3 className="text-sm font-bold text-slate-900">Add Approved Trainer</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                                type="text"
                                required
                                placeholder="Trainer Name"
                                value={trainerForm.data.name}
                                onChange={(e) => trainerForm.setData('name', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <input
                                type="text"
                                required
                                placeholder="Specialty"
                                value={trainerForm.data.specialty}
                                onChange={(e) => trainerForm.setData('specialty', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <textarea
                            rows={2}
                            placeholder="Short bio..."
                            value={trainerForm.data.bio}
                            onChange={(e) => trainerForm.setData('bio', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => trainerForm.setData('photo', e.target.files[0] || null)}
                            className="text-xs"
                        />
                        <div>
                            <button type="submit" className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">
                                Add Trainer
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {tab === 'gallery' && (
                <div className="space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                        {galleryItems.length === 0 ? (
                            <div className="p-6 text-center text-xs text-slate-500">
                                No gallery items uploaded yet.
                            </div>
                        ) : (
                            galleryItems.map((item) => (
                                <div key={item.id} className="p-4 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        {item.image_path && (
                                            <img src={item.image_path} alt={item.alt_text || ''} className="w-14 h-14 rounded-lg object-cover" />
                                        )}
                                        <div>
                                            <div className="font-bold text-sm text-slate-900">{item.title || item.caption || 'Gallery Item'}</div>
                                            <div className="text-xs text-slate-500">{item.instagram_url || item.alt_text}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.post(`/admin/content/gallery/${item.id}`, {
                                                    ...item,
                                                    is_published: !item.is_published,
                                                }, { preserveScroll: true })
                                            }
                                            className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                                                item.is_published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                                            }`}
                                        >
                                            {item.is_published ? 'Published' : 'Unpublished'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => router.delete(`/admin/content/gallery/${item.id}`)}
                                            className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            galleryForm.post('/admin/content/gallery', {
                                forceFormData: true,
                                onSuccess: () => galleryForm.reset('title', 'caption', 'alt_text', 'image', 'instagram_url'),
                            });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
                    >
                        <h3 className="text-sm font-bold text-slate-900">Add Gym Image or Instagram Link</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <select
                                value={galleryForm.data.media_type}
                                onChange={(e) => galleryForm.setData('media_type', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="image">Gym Photograph</option>
                                <option value="instagram">Instagram Post / Reel</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Title / Caption"
                                value={galleryForm.data.caption}
                                onChange={(e) => galleryForm.setData('caption', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <input
                                type="text"
                                placeholder="Alt text"
                                value={galleryForm.data.alt_text}
                                onChange={(e) => galleryForm.setData('alt_text', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => galleryForm.setData('image', e.target.files[0] || null)}
                                className="text-xs"
                            />
                            <input
                                type="url"
                                placeholder="Instagram post/reel URL (optional)"
                                value={galleryForm.data.instagram_url}
                                onChange={(e) => galleryForm.setData('instagram_url', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <button type="submit" className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">
                            Add Gallery Item
                        </button>
                    </form>
                </div>
            )}

            {tab === 'stories' && (
                <div className="space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                        {stories.length === 0 ? (
                            <div className="p-6 text-center text-xs text-slate-500">
                                No member stories published yet. The Member Stories section stays hidden until at least one approved story is published.
                            </div>
                        ) : (
                            stories.map((s) => (
                                <div key={s.id} className="p-4 flex items-center justify-between gap-3">
                                    <div>
                                        <div className="font-bold text-sm text-slate-900">{s.member_name}</div>
                                        <div className="text-xs text-slate-600">“{s.quote}”</div>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.put(`/admin/content/stories/${s.id}`, {
                                                    ...s,
                                                    is_published: !s.is_published,
                                                }, { preserveScroll: true })
                                            }
                                            className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                                                s.is_published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                                            }`}
                                        >
                                            {s.is_published ? 'Published' : 'Hidden'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => router.delete(`/admin/content/stories/${s.id}`)}
                                            className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            storyForm.post('/admin/content/stories', { onSuccess: () => storyForm.reset('member_name', 'since_label', 'quote') });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
                    >
                        <h3 className="text-sm font-bold text-slate-900">Add Approved Member Story</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                                type="text"
                                required
                                placeholder="Member Name"
                                value={storyForm.data.member_name}
                                onChange={(e) => storyForm.setData('member_name', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <input
                                type="text"
                                placeholder="Member since (e.g. Member since 2024)"
                                value={storyForm.data.since_label}
                                onChange={(e) => storyForm.setData('since_label', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <textarea
                            rows={2}
                            required
                            placeholder="Approved member quote..."
                            value={storyForm.data.quote}
                            onChange={(e) => storyForm.setData('quote', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                        <button type="submit" className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">
                            Add Story
                        </button>
                    </form>
                </div>
            )}
        </AdminLayout>
    );
}
