import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, UserCircle } from 'lucide-react';

export default function Login() {
    const { site, flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/member/login');
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <Head>
                <title>Member Portal Sign In — The Soul Train Gym &amp; Spa</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8">
                <div className="text-center mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto mb-3">
                        <UserCircle className="w-7 h-7" />
                    </div>
                    <h1 className="text-xl font-extrabold text-slate-900">{site?.gym_name || 'The Soul Train Gym & Spa'}</h1>
                    <p className="text-xs text-slate-500 mt-1">Private Member Portal</p>
                </div>

                {flash?.success && (
                    <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
                        {flash.success}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label htmlFor="member-login" className="block text-xs font-semibold text-slate-700 mb-1">
                            Email or Phone Number
                        </label>
                        <input
                            id="member-login"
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
                            <label htmlFor="member-password" className="block text-xs font-semibold text-slate-700">
                                Password
                            </label>
                            <Link href="/member/forgot-password" className="text-xs text-blue-700 hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        <input
                            id="member-password"
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm cursor-pointer disabled:opacity-60"
                    >
                        {processing ? 'Signing in...' : 'Sign In to Member Portal'}
                    </button>
                </form>

                <div className="mt-5 pt-4 border-t border-slate-100 text-center">
                    <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800">
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Soul Train Website
                    </Link>
                </div>
            </div>
        </div>
    );
}
