import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function ForgotPassword() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/member/forgot-password');
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <Head>
                <title>Member Password Reset — The Soul Train Gym &amp; Spa</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8">
                <h1 className="text-lg font-extrabold text-slate-900">Member Password Reset</h1>
                <p className="text-xs text-slate-500 mt-1 mb-4">Enter your registered email to receive a password reset link.</p>
                {flash?.success && (
                    <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
                        {flash.success}
                    </div>
                )}
                <form onSubmit={submit} className="space-y-4">
                    <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm cursor-pointer"
                    >
                        {processing ? 'Sending...' : 'Send Reset Link'}
                    </button>
                </form>
                <div className="mt-4 text-center">
                    <Link href="/member/login" className="text-xs text-slate-500 hover:underline">Back to Sign In</Link>
                </div>
            </div>
        </div>
    );
}
