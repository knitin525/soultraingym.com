import React from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors } = useForm({
        token,
        email: email || '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/reset-password');
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <Head>
                <title>Set New Password — The Soul Train Gym &amp; Spa</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 sm:p-8">
                <h1 className="text-lg font-extrabold text-slate-900 mb-4">Set New Password</h1>
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">New Password</label>
                        <input
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                        {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm Password</label>
                        <input
                            type="password"
                            required
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 rounded-lg bg-red-600 text-white font-semibold text-sm cursor-pointer"
                    >
                        {processing ? 'Updating...' : 'Reset Password'}
                    </button>
                </form>
            </div>
        </div>
    );
}
