import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';

export default function Setup() {
    const { site } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/setup');
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <Head>
                <title>First-Time Admin Setup — The Soul Train Gym &amp; Spa</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8">
                <div className="text-center mb-6">
                    <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center mx-auto mb-3">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h1 className="text-xl font-extrabold text-slate-900">{site?.gym_name || 'The Soul Train Gym & Spa'}</h1>
                    <p className="text-sm text-slate-500 mt-1">Create the first administrator account</p>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label htmlFor="setup-name" className="block text-xs font-semibold text-slate-700 mb-1">
                            Full Name
                        </label>
                        <input
                            id="setup-name"
                            type="text"
                            required
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label htmlFor="setup-email" className="block text-xs font-semibold text-slate-700 mb-1">
                            Admin Email
                        </label>
                        <input
                            id="setup-email"
                            type="email"
                            required
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label htmlFor="setup-pass" className="block text-xs font-semibold text-slate-700 mb-1">
                            Password (min 8 characters)
                        </label>
                        <input
                            id="setup-pass"
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                        />
                        {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
                    </div>

                    <div>
                        <label htmlFor="setup-pass2" className="block text-xs font-semibold text-slate-700 mb-1">
                            Confirm Password
                        </label>
                        <input
                            id="setup-pass2"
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
                        className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-sm cursor-pointer disabled:opacity-60"
                    >
                        {processing ? 'Creating Account...' : 'Create Administrator & Continue'}
                    </button>
                </form>
            </div>
        </div>
    );
}
