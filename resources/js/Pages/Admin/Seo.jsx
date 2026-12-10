import React from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function Seo({ settings }) {
    const { data, setData, post, processing } = useForm({
        seo_title: settings.seo_title || '',
        seo_description: settings.seo_description || '',
        seo_keywords: settings.seo_keywords || '',
    });

    return (
        <AdminLayout title="SEO Manager">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    post('/admin/seo', { preserveScroll: true });
                }}
                className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4 max-w-2xl"
            >
                <p className="text-xs text-slate-600">
                    Public pages include automatic XML Sitemap (<code>/sitemap.xml</code>), <code>ExerciseGym</code> JSON-LD metadata, and <code>noindex</code> on admin &amp; member routes.
                </p>
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Meta Title</label>
                    <input
                        type="text"
                        required
                        value={data.seo_title}
                        onChange={(e) => setData('seo_title', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Meta Description</label>
                    <textarea
                        rows={3}
                        required
                        value={data.seo_description}
                        onChange={(e) => setData('seo_description', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Keywords</label>
                    <input
                        type="text"
                        value={data.seo_keywords}
                        onChange={(e) => setData('seo_keywords', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>
                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold cursor-pointer"
                >
                    {processing ? 'Saving...' : 'Save SEO Settings'}
                </button>
            </form>
        </AdminLayout>
    );
}
