import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function MailSettings({ settings }) {
    const [testEmail, setTestEmail] = useState('');
    const { data, setData, post, processing } = useForm({
        mail_mailer: settings.mail_mailer || 'log',
        mail_host: settings.mail_host || '',
        mail_port: settings.mail_port || '587',
        mail_username: settings.mail_username || '',
        mail_password: '',
        mail_encryption: settings.mail_encryption || 'tls',
        mail_from_address: settings.mail_from_address || 'noreply@soultraingym.com',
        mail_from_name: settings.mail_from_name || 'The Soul Train Gym & Spa',
        enquiry_notify_email: settings.enquiry_notify_email || '',
    });

    return (
        <AdminLayout title="Email & Google SMTP">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        post('/admin/mail', {
                            preserveScroll: true,
                            onSuccess: () => setData('mail_password', ''),
                        });
                    }}
                    className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
                >
                    <h2 className="text-sm font-bold text-slate-900">SMTP &amp; Notification Configuration</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Mailer Driver</label>
                            <select
                                value={data.mail_mailer}
                                onChange={(e) => setData('mail_mailer', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                            >
                                <option value="log">Log (Local Testing)</option>
                                <option value="smtp">SMTP (Gmail / Domain SSL)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Enquiry Alert Recipient</label>
                            <input
                                type="email"
                                value={data.enquiry_notify_email}
                                onChange={(e) => setData('enquiry_notify_email', e.target.value)}
                                placeholder="frontdesk@soultraingym.com"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">SMTP Host</label>
                            <input
                                type="text"
                                value={data.mail_host}
                                onChange={(e) => setData('mail_host', e.target.value)}
                                placeholder="smtp.gmail.com"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Port</label>
                                <input
                                    type="number"
                                    value={data.mail_port}
                                    onChange={(e) => setData('mail_port', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">Encryption</label>
                                <select
                                    value={data.mail_encryption}
                                    onChange={(e) => setData('mail_encryption', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                                >
                                    <option value="tls">TLS (587)</option>
                                    <option value="ssl">SSL (465)</option>
                                    <option value="none">None</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">SMTP Username</label>
                            <input
                                type="text"
                                value={data.mail_username}
                                onChange={(e) => setData('mail_username', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                SMTP Password {settings.has_password ? '(Saved — enter to replace)' : ''}
                            </label>
                            <input
                                type="password"
                                value={data.mail_password}
                                onChange={(e) => setData('mail_password', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">From Email</label>
                            <input
                                type="email"
                                required
                                value={data.mail_from_address}
                                onChange={(e) => setData('mail_from_address', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">From Name</label>
                            <input
                                type="text"
                                required
                                value={data.mail_from_name}
                                onChange={(e) => setData('mail_from_name', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold cursor-pointer"
                    >
                        {processing ? 'Saving...' : 'Save SMTP Settings'}
                    </button>
                </form>

                <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 h-fit">
                    <h2 className="text-sm font-bold text-slate-900">Send Test Email</h2>
                    <p className="text-xs text-slate-500">Verify email delivery after saving your SMTP settings.</p>
                    <input
                        type="email"
                        value={testEmail}
                        onChange={(e) => setTestEmail(e.target.value)}
                        placeholder="recipient@example.com"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <button
                        type="button"
                        onClick={() => router.post('/admin/mail/test', { test_email: testEmail })}
                        className="w-full py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                    >
                        Send Test Email
                    </button>
                </div>
            </div>
        </AdminLayout>
    );
}
