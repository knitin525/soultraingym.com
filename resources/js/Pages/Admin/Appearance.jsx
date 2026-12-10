import React from 'react';
import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { ArrowDown, ArrowUp, RotateCcw } from 'lucide-react';

export default function Appearance({ settings, sections = [] }) {
    const { data, setData, post, processing } = useForm({
        gym_name: settings.gym_name || 'The Soul Train Gym & Spa',
        tagline: settings.tagline || '',
        primary_color: settings.primary_color || '#dc2626',
        secondary_color: settings.secondary_color || '#0f172a',
        accent_color: settings.accent_color || '#f59e0b',
        bg_color: settings.bg_color || '#f8fafc',
        heading_color: settings.heading_color || '#0f172a',
        text_color: settings.text_color || '#334155',
        button_radius: settings.button_radius || '10px',
        font_heading: settings.font_heading || 'Montserrat',
        font_body: settings.font_body || 'Inter',
        theme_mode: settings.theme_mode || 'light',
        logo: null,
        homepage_sections: sections,
    });

    const moveSection = (index, dir) => {
        const next = [...data.homepage_sections];
        const target = index + dir;
        if (target < 0 || target >= next.length) return;
        const temp = next[index];
        next[index] = next[target];
        next[target] = temp;
        const reordered = next.map((s, idx) => ({ ...s, order: idx + 1 }));
        setData('homepage_sections', reordered);
    };

    const toggleSection = (index) => {
        const next = data.homepage_sections.map((s, idx) =>
            idx === index ? { ...s, enabled: !s.enabled } : s
        );
        setData('homepage_sections', next);
    };

    return (
        <AdminLayout title="Appearance & Theme">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    post('/admin/appearance', { forceFormData: true, preserveScroll: true });
                }}
                className="space-y-5"
            >
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900">Branding, Colors &amp; Typography</h2>
                        <button
                            type="button"
                            onClick={() => router.post('/admin/appearance/restore')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Restore Defaults
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Gym Name</label>
                            <input
                                type="text"
                                required
                                value={data.gym_name}
                                onChange={(e) => setData('gym_name', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Theme Mode</label>
                            <select
                                value={data.theme_mode}
                                onChange={(e) => setData('theme_mode', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="light">Light Mode</option>
                                <option value="dark">Dark Mode</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Upload Logo</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData('logo', e.target.files[0] || null)}
                                className="text-xs"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Color</label>
                            <input
                                type="color"
                                value={data.primary_color}
                                onChange={(e) => setData('primary_color', e.target.value)}
                                className="h-10 w-full rounded border border-slate-300"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Heading Font</label>
                            <select
                                value={data.font_heading}
                                onChange={(e) => setData('font_heading', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="Montserrat">Montserrat</option>
                                <option value="Poppins">Poppins</option>
                                <option value="Inter">Inter</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Body Font</label>
                            <select
                                value={data.font_body}
                                onChange={(e) => setData('font_body', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="Inter">Inter</option>
                                <option value="Poppins">Poppins</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                    <h2 className="text-sm font-bold text-slate-900">Homepage Section Visibility &amp; Order</h2>
                    <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                        {data.homepage_sections.map((sec, idx) => (
                            <div key={sec.key} className="px-4 py-3 flex items-center justify-between gap-3">
                                <label className="flex items-center gap-3 text-sm font-medium text-slate-800 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(sec.enabled)}
                                        onChange={() => toggleSection(idx)}
                                    />
                                    <span>{sec.label}</span>
                                </label>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => moveSection(idx, -1)}
                                        disabled={idx === 0}
                                        className="p-1.5 rounded border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                                        title="Move up"
                                    >
                                        <ArrowUp className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => moveSection(idx, 1)}
                                        disabled={idx === data.homepage_sections.length - 1}
                                        className="p-1.5 rounded border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                                        title="Move down"
                                    >
                                        <ArrowDown className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
                >
                    {processing ? 'Saving...' : 'Save Appearance & Section Order'}
                </button>
            </form>
        </AdminLayout>
    );
}
