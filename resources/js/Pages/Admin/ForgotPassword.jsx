import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function ForgotPassword() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/forgot-password');
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <Head>
                <title>Reset Admin Password — The Soul Train Gym &amp; Spa</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 sm:p-8">
                <h1 className="text-lg font-extrabold text-slate-900">Forgot Admin Password</h1>
                <p className="text-xs text-slate-500 mt-1 mb-4">Enter your administrator email to receive a reset link.</p>
                {flash?.success && (
                    <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
                        {flash.success}
                    </div>
                )}
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label htmlFor="fp-email" className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                        <input
                            id="fp-email"
                            type="email"
                            required
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 rounded-lg bg-red-600 text-white font-semibold text-sm cursor-pointer"
                    >
                        {processing ? 'Sending...' : 'Send Reset Link'}
                    </button>
                </form>
                <div className="mt-4 text-center">
                    <Link href="/admin/login" className="text-xs text-slate-500 hover:underline">Back to Sign In</Link>
                </div>
            </div>
        </div>
    );
}
