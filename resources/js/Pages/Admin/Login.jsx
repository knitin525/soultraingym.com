import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Shield } from 'lucide-react';

export default function Login() {
    const { site, flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <Head>
                <title>Admin Sign In — The Soul Train Gym &amp; Spa</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 sm:p-8">
                <div className="text-center mb-6">
                    <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center mx-auto mb-3">
                        <Shield className="w-6 h-6" />
                    </div>
                    <h1 className="text-xl font-extrabold text-slate-900">{site?.gym_name || 'The Soul Train Gym & Spa'}</h1>
                    <p className="text-xs text-slate-500 mt-1">Administrator Sign In</p>
                </div>

                {flash?.success && (
                    <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
                        {flash.success}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label htmlFor="admin-login" className="block text-xs font-semibold text-slate-700 mb-1">
                            Email or Username
                        </label>
                        <input
                            id="admin-login"
                            type="text"
                            required
                            autoFocus
                            value={data.login}
                            onChange={(e) => setData('login', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                        {errors.login && <p className="text-xs text-red-600 mt-1">{errors.login}</p>}
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700">
                                Password
                            </label>
                            <Link href="/admin/forgot-password" className="text-xs text-red-600 hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        <input
                            id="admin-password"
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                    </div>

                    <label className="flex items-center gap-2 text-xs text-slate-600">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        Keep me signed in
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-sm cursor-pointer disabled:opacity-60"
                    >
                        {processing ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-5 pt-4 border-t border-slate-100 text-center">
                    <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800">
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Public Website
                    </Link>
                </div>
            </div>
        </div>
    );
}
