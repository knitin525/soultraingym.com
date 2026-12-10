import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { CheckCircle2, Eye, EyeOff, Pencil, Plus, ShieldCheck, Trash2 } from 'lucide-react';

function splitLines(text) {
    return String(text || '')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
}

function splitParagraphs(text) {
    return String(text || '')
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);
}

export default function Content({
    settings,
    aboutHighlights = [],
    goalPages = [],
    nutritionArticles = [],
    programs = [],
    trainers = [],
    galleryItems = [],
    stories = [],
}) {
    const [tab, setTab] = useState('copy');
    const [editingStoryId, setEditingStoryId] = useState(null);

    const copyForm = useForm({
        hero_brand_label: settings.hero_brand_label || '',
        hero_headline: settings.hero_headline || '',
        hero_subheadline: settings.hero_subheadline || '',
        hero_primary_cta: settings.hero_primary_cta || '',
        hero_secondary_cta: settings.hero_secondary_cta || '',
        hero_image: null,
        remove_hero_image: false,
        hero_image_approved: String(settings.hero_image_approved) === '1',
        about_heading: settings.about_heading || '',
        about_body: settings.about_body || '',
        about_image: null,
        remove_about_image: false,
        about_image_approved: String(settings.about_image_approved) === '1',
        about_highlights: aboutHighlights,
        founder_badge: settings.founder_badge || 'Founder Message',
        founder_name: settings.founder_name || '',
        founder_title: settings.founder_title || '',
        founder_message: settings.founder_message || '',
        founder_image: null,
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

    const goalsForm = useForm({
        goals_heading: settings.goals_heading || 'What brings you to the gym?',
        goals_intro: settings.goals_intro || '',
        goals: goalPages.map((g) => ({
            slug: g.slug,
            title: g.title || '',
            short_label: g.short_label || g.title || '',
            card_summary: g.card_summary || '',
            opening: g.opening || '',
            activitiesText: (g.activities || []).join('\n'),
            expectationsText: (g.expectations || []).join('\n'),
            questionsText: (g.questions || []).join('\n'),
            cta_label: g.cta_label || 'Enquire About This Goal',
            show_nutrition_link: Boolean(g.show_nutrition_link),
        })),
    });

    const nutritionForm = useForm({
        nutrition_heading: settings.nutrition_heading || 'Everyday Nutrition Guide',
        nutrition_intro: settings.nutrition_intro || '',
        nutrition_source_note: settings.nutrition_source_note || '',
        articles: nutritionArticles.map((a) => ({
            slug: a.slug,
            title: a.title || '',
            summary: a.summary || '',
            paragraphsText: (a.paragraphs || []).join('\n\n'),
        })),
    });

    const progForm = useForm({
        name: '',
        category: 'fitness',
        summary: '',
        schedule_note: '',
        icon: 'dumbbell',
        image: null,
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
        milestone: '',
        before_date: '',
        after_date: '',
        before_image: null,
        after_image: null,
        quote: '',
        rating: 5,
        consent_recorded: false,
        consent_note: '',
        is_approved: false,
        is_published: false,
        sort_order: stories.length + 1,
    });

    const editStoryForm = useForm({
        member_name: '',
        since_label: '',
        milestone: '',
        before_date: '',
        after_date: '',
        before_image: null,
        after_image: null,
        remove_before_image: false,
        remove_after_image: false,
        quote: '',
        rating: 5,
        consent_recorded: false,
        consent_note: '',
        is_approved: false,
        is_published: false,
        sort_order: 0,
    });

    const beginStoryEdit = (s) => {
        setEditingStoryId(s.id);
        editStoryForm.setData({
            member_name: s.member_name || '',
            since_label: s.since_label || '',
            milestone: s.milestone || '',
            before_date: s.before_date ? String(s.before_date).slice(0, 10) : '',
            after_date: s.after_date ? String(s.after_date).slice(0, 10) : '',
            before_image: null,
            after_image: null,
            remove_before_image: false,
            remove_after_image: false,
            quote: s.quote || '',
            rating: s.rating || 5,
            consent_recorded: Boolean(s.consent_recorded),
            consent_note: s.consent_note || '',
            is_approved: Boolean(s.is_approved),
            is_published: Boolean(s.is_published),
            sort_order: s.sort_order || 0,
        });
    };

    const submitGoals = (e) => {
        e.preventDefault();
        goalsForm.transform((d) => ({
            goals_heading: d.goals_heading,
            goals_intro: d.goals_intro,
            goals: d.goals.map((g) => ({
                slug: g.slug,
                title: g.title,
                short_label: g.short_label,
                card_summary: g.card_summary,
                opening: g.opening,
                activities: splitLines(g.activitiesText),
                expectations: splitLines(g.expectationsText),
                questions: splitLines(g.questionsText),
                cta_label: g.cta_label,
                show_nutrition_link: g.show_nutrition_link,
            })),
        }));
        goalsForm.post('/admin/content/goals', { preserveScroll: true });
    };

    const submitNutrition = (e) => {
        e.preventDefault();
        nutritionForm.transform((d) => ({
            nutrition_heading: d.nutrition_heading,
            nutrition_intro: d.nutrition_intro,
            nutrition_source_note: d.nutrition_source_note,
            articles: d.articles.map((a) => ({
                slug: a.slug,
                title: a.title,
                summary: a.summary,
                paragraphs: splitParagraphs(a.paragraphsText),
            })),
        }));
        nutritionForm.post('/admin/content/nutrition', { preserveScroll: true });
    };

    const updateGoalField = (idx, field, value) => {
        const next = goalsForm.data.goals.map((g, i) => (i === idx ? { ...g, [field]: value } : g));
        goalsForm.setData('goals', next);
    };

    const updateArticleField = (idx, field, value) => {
        const next = nutritionForm.data.articles.map((a, i) => (i === idx ? { ...a, [field]: value } : a));
        nutritionForm.setData('articles', next);
    };

    const tabs = [
        { id: 'copy', label: 'Hero, About & Contact' },
        { id: 'goals', label: 'Goal Pages (4)' },
        { id: 'nutrition', label: 'Nutrition Guide (3)' },
        { id: 'programs', label: `Programs (${programs.length})` },
        { id: 'trainers', label: `Trainers (${trainers.length})` },
        { id: 'gallery', label: `Gallery (${galleryItems.length})` },
        { id: 'stories', label: `Before & After (${stories.length})` },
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
                            <div className="sm:col-span-2 rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <label className="block text-xs font-semibold text-slate-700">
                                        Wide Hero Photo (Rooftop or Training Session — JPG/PNG/WebP)
                                    </label>
                                    <div className="flex flex-wrap gap-3 text-xs">
                                        {settings.google_maps_directions_url && (
                                            <a
                                                href={settings.google_maps_directions_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-700 hover:underline font-medium"
                                            >
                                                Open Google Listing
                                            </a>
                                        )}
                                        {settings.instagram_url && (
                                            <a
                                                href={settings.instagram_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-700 hover:underline font-medium"
                                            >
                                                Open @thesoultraingym
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => copyForm.setData('hero_image', e.target.files[0] || null)}
                                    className="text-xs block"
                                />
                                <div className="flex flex-wrap items-center gap-4 pt-1">
                                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={copyForm.data.hero_image_approved}
                                            onChange={(e) => copyForm.setData('hero_image_approved', e.target.checked)}
                                        />
                                        Owner permission confirmed — publish this hero photo publicly
                                    </label>
                                    {settings.hero_image_path && (
                                        <label className="inline-flex items-center gap-1.5 text-xs text-red-600 cursor-pointer">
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
                            <div className="sm:col-span-2 rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2">
                                <label className="block text-xs font-semibold text-slate-700">About Photo (optional, owner-approved only)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => copyForm.setData('about_image', e.target.files[0] || null)}
                                    className="text-xs block"
                                />
                                <div className="flex flex-wrap items-center gap-4 pt-1">
                                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={copyForm.data.about_image_approved}
                                            onChange={(e) => copyForm.setData('about_image_approved', e.target.checked)}
                                        />
                                        Owner permission confirmed — publish this About photo publicly
                                    </label>
                                    {settings.about_image_path && (
                                        <label className="inline-flex items-center gap-1.5 text-xs text-red-600 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={copyForm.data.remove_about_image}
                                                onChange={(e) => copyForm.setData('remove_about_image', e.target.checked)}
                                            />
                                            Remove current About image
                                        </label>
                                    )}
                                </div>
                            </div>
                            <div className="sm:col-span-2 rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-3">
                                <div className="text-xs font-bold text-slate-800">Founder Message Card (About Section)</div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <input
                                        type="text"
                                        placeholder="Badge (e.g. Founder Message)"
                                        value={copyForm.data.founder_badge}
                                        onChange={(e) => copyForm.setData('founder_badge', e.target.value)}
                                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Founder Name"
                                        value={copyForm.data.founder_name}
                                        onChange={(e) => copyForm.setData('founder_name', e.target.value)}
                                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Founder Subtitle / Achievement"
                                        value={copyForm.data.founder_title}
                                        onChange={(e) => copyForm.setData('founder_title', e.target.value)}
                                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                    />
                                </div>
                                <textarea
                                    rows={3}
                                    placeholder="Founder message (separate paragraphs with a blank line)..."
                                    value={copyForm.data.founder_message}
                                    onChange={(e) => copyForm.setData('founder_message', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                />
                                <div>
                                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Founder Photo (optional)</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => copyForm.setData('founder_image', e.target.files[0] || null)}
                                        className="text-xs block"
                                    />
                                </div>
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
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Before &amp; After Stories Heading</label>
                                <input
                                    type="text"
                                    value={copyForm.data.stories_heading}
                                    onChange={(e) => copyForm.setData('stories_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Before &amp; After Intro</label>
                                <input
                                    type="text"
                                    value={copyForm.data.stories_intro}
                                    onChange={(e) => copyForm.setData('stories_intro', e.target.value)}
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

            {tab === 'goals' && (
                <form onSubmit={submitGoals} className="space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <h2 className="text-sm font-bold text-slate-900">Homepage Goal Selector Heading</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Selector Heading</label>
                                <input
                                    type="text"
                                    required
                                    value={goalsForm.data.goals_heading}
                                    onChange={(e) => goalsForm.setData('goals_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Selector Intro</label>
                                <input
                                    type="text"
                                    value={goalsForm.data.goals_intro}
                                    onChange={(e) => goalsForm.setData('goals_intro', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {goalsForm.data.goals.map((g, idx) => (
                        <div key={g.slug} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                <h3 className="text-sm font-bold text-slate-900">
                                    Goal Page: {g.title} <span className="text-xs font-normal text-slate-500">(/goals/{g.slug})</span>
                                </h3>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Page Title</label>
                                    <input
                                        type="text"
                                        required
                                        value={g.title}
                                        onChange={(e) => updateGoalField(idx, 'title', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Button Label</label>
                                    <input
                                        type="text"
                                        required
                                        value={g.cta_label}
                                        onChange={(e) => updateGoalField(idx, 'cta_label', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Homepage Card Summary</label>
                                    <input
                                        type="text"
                                        required
                                        value={g.card_summary}
                                        onChange={(e) => updateGoalField(idx, 'card_summary', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Opening Copy</label>
                                    <textarea
                                        rows={2}
                                        required
                                        value={g.opening}
                                        onChange={(e) => updateGoalField(idx, 'opening', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Soul Train Activities (1 per line)</label>
                                    <textarea
                                        rows={4}
                                        value={g.activitiesText}
                                        onChange={(e) => updateGoalField(idx, 'activitiesText', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">What Beginners Can Expect (1 per line)</label>
                                    <textarea
                                        rows={4}
                                        value={g.expectationsText}
                                        onChange={(e) => updateGoalField(idx, 'expectationsText', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">Questions for First Visit (1 per line)</label>
                                    <textarea
                                        rows={3}
                                        value={g.questionsText}
                                        onChange={(e) => updateGoalField(idx, 'questionsText', e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={g.show_nutrition_link}
                                            onChange={(e) => updateGoalField(idx, 'show_nutrition_link', e.target.checked)}
                                        />
                                        Show link to Nutrition Guide on this goal page
                                    </label>
                                </div>
                            </div>
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={goalsForm.processing}
                        className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
                    >
                        {goalsForm.processing ? 'Saving...' : 'Save Goal Pages'}
                    </button>
                </form>
            )}

            {tab === 'nutrition' && (
                <form onSubmit={submitNutrition} className="space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <h2 className="text-sm font-bold text-slate-900">Nutrition Guide Header &amp; Source Note</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Page Heading</label>
                                <input
                                    type="text"
                                    required
                                    value={nutritionForm.data.nutrition_heading}
                                    onChange={(e) => nutritionForm.setData('nutrition_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Intro Copy</label>
                                <input
                                    type="text"
                                    value={nutritionForm.data.nutrition_intro}
                                    onChange={(e) => nutritionForm.setData('nutrition_intro', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-slate-700 mb-1">WHO India Citation &amp; Disclaimer</label>
                                <textarea
                                    rows={2}
                                    value={nutritionForm.data.nutrition_source_note}
                                    onChange={(e) => nutritionForm.setData('nutrition_source_note', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {nutritionForm.data.articles.map((art, idx) => (
                        <div key={art.slug} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                            <h3 className="text-sm font-bold text-slate-900">Article 0{idx + 1}</h3>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Article Title</label>
                                <input
                                    type="text"
                                    required
                                    value={art.title}
                                    onChange={(e) => updateArticleField(idx, 'title', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Short Summary</label>
                                <input
                                    type="text"
                                    required
                                    value={art.summary}
                                    onChange={(e) => updateArticleField(idx, 'summary', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Article Body (separate paragraphs with a blank line)</label>
                                <textarea
                                    rows={5}
                                    required
                                    value={art.paragraphsText}
                                    onChange={(e) => updateArticleField(idx, 'paragraphsText', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={nutritionForm.processing}
                        className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
                    >
                        {nutritionForm.processing ? 'Saving...' : 'Save Nutrition Guide'}
                    </button>
                </form>
            )}

            {tab === 'programs' && (
                <div className="space-y-5">
                    <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                        {programs.map((prog) => (
                            <div key={prog.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    {prog.image_path && (
                                        <img src={prog.image_path} alt={prog.name} className="w-16 h-12 rounded-lg object-cover border border-slate-200 shrink-0" />
                                    )}
                                    <div>
                                        <div className="font-bold text-sm text-slate-900">{prog.name}</div>
                                        <div className="text-xs text-slate-600">{prog.summary}</div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 shrink-0">
                                    <label className="px-2.5 py-1 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
                                        {prog.image_path ? 'Change Photo' : 'Upload Photo'}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                if (!file) return;
                                                router.post(`/admin/content/programs/${prog.id}`, {
                                                    name: prog.name,
                                                    category: prog.category,
                                                    summary: prog.summary,
                                                    schedule_note: prog.schedule_note || '',
                                                    icon: prog.icon || 'dumbbell',
                                                    is_published: prog.is_published ? 1 : 0,
                                                    sort_order: prog.sort_order || 0,
                                                    image: file,
                                                }, { forceFormData: true, preserveScroll: true });
                                            }}
                                        />
                                    </label>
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
                            progForm.post('/admin/content/programs', {
                                forceFormData: true,
                                onSuccess: () => progForm.reset('name', 'summary', 'schedule_note', 'image'),
                            });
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
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => progForm.setData('image', e.target.files[0] || null)}
                            className="text-xs block"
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
                    <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-slate-800">
                        Publish photos only when The Soul Train Gym &amp; Spa has owner/member permission to use them. Use the Google listing or @thesoultraingym to review approved media.
                    </div>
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
                        <h3 className="text-sm font-bold text-slate-900">Add Permission-Confirmed Gym Image or Instagram Link</h3>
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
                    <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-xs text-slate-800 flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                        <span>
                            Before &amp; After stories stay hidden on the homepage and public Before &amp; After page until <strong>recorded member consent</strong>, <strong>admin approval</strong> and <strong>Publish</strong> are all enabled.
                        </span>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                        {stories.length === 0 ? (
                            <div className="p-6 text-center text-xs text-slate-500">
                                No member stories added yet. The homepage Before &amp; After preview remains hidden until the first approved story is published.
                            </div>
                        ) : (
                            stories.map((s) => {
                                const canPublish = Boolean(s.consent_recorded && s.is_approved);
                                const isEditing = editingStoryId === s.id;

                                return (
                                    <div key={s.id} className="p-4 space-y-3">
                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                            <div className="flex items-start gap-3">
                                                {(s.before_image_path || s.after_image_path) && (
                                                    <div className="flex gap-1.5 shrink-0">
                                                        {s.before_image_path && (
                                                            <img src={s.before_image_path} alt="Before" className="w-12 h-12 rounded-lg object-cover border border-slate-200" />
                                                        )}
                                                        {s.after_image_path && (
                                                            <img src={s.after_image_path} alt="After" className="w-12 h-12 rounded-lg object-cover border border-slate-200" />
                                                        )}
                                                    </div>
                                                )}
                                                <div className="space-y-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-bold text-sm text-slate-900">{s.member_name}</span>
                                                        {s.milestone && (
                                                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-slate-900 text-[11px] font-semibold">
                                                                {s.milestone}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="text-xs text-slate-600">“{s.quote}”</div>
                                                    <div className="flex flex-wrap gap-2 text-[11px]">
                                                        <span className={`px-2 py-0.5 rounded font-semibold ${s.consent_recorded ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}>
                                                            {s.consent_recorded ? 'Consent Recorded' : 'Needs Consent'}
                                                        </span>
                                                        <span className={`px-2 py-0.5 rounded font-semibold ${s.is_approved ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                                                            {s.is_approved ? 'Admin Approved' : 'Pending Approval'}
                                                        </span>
                                                        {s.consent_note && <span className="text-slate-500">{s.consent_note}</span>}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => (isEditing ? setEditingStoryId(null) : beginStoryEdit(s))}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                                                >
                                                    <Pencil className="w-3 h-3" />
                                                    {isEditing ? 'Close' : 'Edit'}
                                                </button>
                                                <button
                                                    type="button"
                                                    disabled={!s.is_published && !canPublish}
                                                    title={!canPublish ? 'Record consent and admin approval first' : ''}
                                                    onClick={() =>
                                                        router.post(`/admin/content/stories/${s.id}`, {
                                                            member_name: s.member_name,
                                                            since_label: s.since_label || '',
                                                            milestone: s.milestone || '',
                                                            before_date: s.before_date ? String(s.before_date).slice(0, 10) : '',
                                                            after_date: s.after_date ? String(s.after_date).slice(0, 10) : '',
                                                            quote: s.quote,
                                                            rating: s.rating || 5,
                                                            consent_recorded: s.consent_recorded ? 1 : 0,
                                                            consent_note: s.consent_note || '',
                                                            is_approved: s.is_approved ? 1 : 0,
                                                            is_published: !s.is_published ? 1 : 0,
                                                            sort_order: s.sort_order || 0,
                                                        }, { preserveScroll: true })
                                                    }
                                                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                                                        s.is_published
                                                            ? 'bg-emerald-50 text-emerald-700 cursor-pointer'
                                                            : canPublish
                                                            ? 'bg-slate-900 text-white cursor-pointer'
                                                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                    }`}
                                                >
                                                    {s.is_published ? 'Published' : 'Publish'}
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

                                        {isEditing && (
                                            <form
                                                onSubmit={(e) => {
                                                    e.preventDefault();
                                                    editStoryForm.post(`/admin/content/stories/${s.id}`, {
                                                        forceFormData: true,
                                                        preserveScroll: true,
                                                        onSuccess: () => setEditingStoryId(null),
                                                    });
                                                }}
                                                className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                                            >
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="Member Name"
                                                        value={editStoryForm.data.member_name}
                                                        onChange={(e) => editStoryForm.setData('member_name', e.target.value)}
                                                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Progress milestone"
                                                        value={editStoryForm.data.milestone}
                                                        onChange={(e) => editStoryForm.setData('milestone', e.target.value)}
                                                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Since label"
                                                        value={editStoryForm.data.since_label}
                                                        onChange={(e) => editStoryForm.setData('since_label', e.target.value)}
                                                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                                    />
                                                    <div>
                                                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Before Date</label>
                                                        <input
                                                            type="date"
                                                            value={editStoryForm.data.before_date}
                                                            onChange={(e) => editStoryForm.setData('before_date', e.target.value)}
                                                            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">After Date</label>
                                                        <input
                                                            type="date"
                                                            value={editStoryForm.data.after_date}
                                                            onChange={(e) => editStoryForm.setData('after_date', e.target.value)}
                                                            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Consent Reference</label>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g. Written form signed Dec 2026"
                                                            value={editStoryForm.data.consent_note}
                                                            onChange={(e) => editStoryForm.setData('consent_note', e.target.value)}
                                                            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Replace Before Photo</label>
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={(e) => editStoryForm.setData('before_image', e.target.files[0] || null)}
                                                            className="text-xs"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Replace After Photo</label>
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={(e) => editStoryForm.setData('after_image', e.target.files[0] || null)}
                                                            className="text-xs"
                                                        />
                                                    </div>
                                                </div>
                                                <textarea
                                                    rows={2}
                                                    required
                                                    value={editStoryForm.data.quote}
                                                    onChange={(e) => editStoryForm.setData('quote', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                                                />
                                                <div className="flex flex-wrap items-center gap-4 text-xs">
                                                    <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={editStoryForm.data.consent_recorded}
                                                            onChange={(e) => {
                                                                const checked = e.target.checked;
                                                                editStoryForm.setData((prev) => ({
                                                                    ...prev,
                                                                    consent_recorded: checked,
                                                                    is_published: checked && prev.is_approved ? prev.is_published : false,
                                                                }));
                                                            }}
                                                        />
                                                        Member consent recorded
                                                    </label>
                                                    <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={editStoryForm.data.is_approved}
                                                            onChange={(e) => {
                                                                const checked = e.target.checked;
                                                                editStoryForm.setData((prev) => ({
                                                                    ...prev,
                                                                    is_approved: checked,
                                                                    is_published: checked && prev.consent_recorded ? prev.is_published : false,
                                                                }));
                                                            }}
                                                        />
                                                        Admin approved
                                                    </label>
                                                    <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            disabled={!editStoryForm.data.consent_recorded || !editStoryForm.data.is_approved}
                                                            checked={editStoryForm.data.is_published}
                                                            onChange={(e) => editStoryForm.setData('is_published', e.target.checked)}
                                                        />
                                                        Publish publicly
                                                    </label>
                                                </div>
                                                {editStoryForm.errors.is_published && (
                                                    <p className="text-xs text-red-600">{editStoryForm.errors.is_published}</p>
                                                )}
                                                <button type="submit" className="px-4 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">
                                                    Save Story Changes
                                                </button>
                                            </form>
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            storyForm.post('/admin/content/stories', {
                                forceFormData: true,
                                preserveScroll: true,
                                onSuccess: () =>
                                    storyForm.reset(
                                        'member_name',
                                        'since_label',
                                        'milestone',
                                        'before_date',
                                        'after_date',
                                        'before_image',
                                        'after_image',
                                        'quote',
                                        'consent_recorded',
                                        'consent_note',
                                        'is_approved',
                                        'is_published'
                                    ),
                            });
                        }}
                        className="bg-white rounded-xl border border-slate-200 p-5 space-y-4"
                    >
                        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-amber-500" />
                            Add Genuine Before &amp; After Member Story
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                                type="text"
                                required
                                placeholder="Member Name *"
                                value={storyForm.data.member_name}
                                onChange={(e) => storyForm.setData('member_name', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <div>
                                <input
                                    type="text"
                                    list="soultrain-milestones"
                                    placeholder="Progress milestone (e.g. Completed first class)"
                                    value={storyForm.data.milestone}
                                    onChange={(e) => storyForm.setData('milestone', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <datalist id="soultrain-milestones">
                                    <option value="Completed first group class" />
                                    <option value="Built a consistent weekly routine" />
                                    <option value="Completed first month on the rooftop" />
                                    <option value="Improved daily stamina" />
                                </datalist>
                            </div>
                            <input
                                type="text"
                                placeholder="Member since (e.g. Member since 2025)"
                                value={storyForm.data.since_label}
                                onChange={(e) => storyForm.setData('since_label', e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Before Photo (optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => storyForm.setData('before_image', e.target.files[0] || null)}
                                    className="text-xs block mb-2"
                                />
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Before Date</label>
                                <input
                                    type="date"
                                    value={storyForm.data.before_date}
                                    onChange={(e) => storyForm.setData('before_date', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">After Photo (optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => storyForm.setData('after_image', e.target.files[0] || null)}
                                    className="text-xs block mb-2"
                                />
                                <label className="block text-xs font-semibold text-slate-700 mb-1">After Date</label>
                                <input
                                    type="date"
                                    value={storyForm.data.after_date}
                                    onChange={(e) => storyForm.setData('after_date', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                {storyForm.errors.after_date && (
                                    <p className="text-xs text-red-600 mt-1">{storyForm.errors.after_date}</p>
                                )}
                            </div>
                        </div>

                        <textarea
                            rows={3}
                            required
                            placeholder="Member's own words..."
                            value={storyForm.data.quote}
                            onChange={(e) => storyForm.setData('quote', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />

                        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-3">
                            <input
                                type="text"
                                placeholder="Consent note / reference (e.g. Written consent signed on 2026-12-10)"
                                value={storyForm.data.consent_note}
                                onChange={(e) => storyForm.setData('consent_note', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                            />
                            <div className="flex flex-wrap items-center gap-4 text-xs">
                                <label className="inline-flex items-center gap-1.5 font-semibold text-slate-800 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={storyForm.data.consent_recorded}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            storyForm.setData((prev) => ({
                                                ...prev,
                                                consent_recorded: checked,
                                                is_published: checked && prev.is_approved ? prev.is_published : false,
                                            }));
                                        }}
                                    />
                                    Recorded member consent obtained
                                </label>
                                <label className="inline-flex items-center gap-1.5 font-semibold text-slate-800 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={storyForm.data.is_approved}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            storyForm.setData((prev) => ({
                                                ...prev,
                                                is_approved: checked,
                                                is_published: checked && prev.consent_recorded ? prev.is_published : false,
                                            }));
                                        }}
                                    />
                                    Admin approval confirmed
                                </label>
                                <label className="inline-flex items-center gap-1.5 font-semibold text-slate-800 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        disabled={!storyForm.data.consent_recorded || !storyForm.data.is_approved}
                                        checked={storyForm.data.is_published}
                                        onChange={(e) => storyForm.setData('is_published', e.target.checked)}
                                    />
                                    Publish publicly
                                </label>
                            </div>
                            {storyForm.errors.is_published && (
                                <p className="text-xs text-red-600">{storyForm.errors.is_published}</p>
                            )}
                        </div>

                        <button type="submit" disabled={storyForm.processing} className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">
                            {storyForm.processing ? 'Saving...' : 'Save Story'}
                        </button>
                    </form>
                </div>
            )}
        </AdminLayout>
    );
}
