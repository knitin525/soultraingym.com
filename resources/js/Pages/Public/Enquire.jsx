import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function Enquire({
    content,
    plans = [],
    programs = [],
    goalPages = [],
    navItems = [],
    seo = {},
    selectedPlanId = '',
    selectedGoal = '',
    initialType = 'membership',
}) {
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        enquiry_type: initialType || 'membership',
        name: '',
        phone: '',
        email: '',
        membership_plan_id: selectedPlanId ? String(selectedPlanId) : '',
        program_interest: '',
        goal: selectedGoal || '',
        preferred_date: '',
        message: '',
    });

    const submitEnquiry = (e) => {
        e.preventDefault();
        post('/enquiries', {
            preserveScroll: true,
            onSuccess: () => {
                reset('name', 'phone', 'email', 'preferred_date', 'message');
            },
        });
    };

    const selectedPlan = plans.find((p) => String(p.id) === String(data.membership_plan_id));

    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            <section className="bg-[#0f172a] text-white py-12 md:py-16">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-400">
                        Membership &amp; Trial Enquiry
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
                        {data.enquiry_type === 'trial' ? 'Book a Free Trial Session' : 'Enquire About Membership'}
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl">
                        Submit your details below. Our Sector 20, Panchkula team will reach out to confirm your plan or trial visit.
                    </p>
                </div>
            </section>

            <section className="py-12 md:py-16">
                <div className="max-w-3xl mx-auto px-4 sm:px-6">
                    <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-10 shadow-sm">
                        {data.goal && (
                            <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-slate-900 flex items-center justify-between gap-2">
                                <span>
                                    Selected Goal: <strong>{data.goal}</strong>
                                </span>
                            </div>
                        )}

                        {selectedPlan && data.enquiry_type === 'membership' && (
                            <div className="mb-6 rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-slate-900 flex items-center justify-between gap-2">
                                <span>
                                    Selected Plan: <strong>{selectedPlan.name}</strong> ({selectedPlan.duration_label})
                                </span>
                                <span className="font-extrabold text-blue-900">{selectedPlan.formatted_price}</span>
                            </div>
                        )}

                        {flash?.success && (
                            <div
                                role="status"
                                className="mb-6 rounded-xl bg-slate-900 text-white px-4 py-3 text-sm font-medium border-l-4 border-red-600"
                            >
                                {flash.success}
                            </div>
                        )}

                        <form onSubmit={submitEnquiry} className="space-y-5">
                            <div>
                                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                                    Enquiry Type
                                </span>
                                <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1.5 rounded-xl">
                                    {[
                                        { id: 'membership', label: 'Membership' },
                                        { id: 'trial', label: 'Free Trial' },
                                        { id: 'general', label: 'General' },
                                    ].map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => setData('enquiry_type', opt.id)}
                                            className={`py-2.5 px-3 rounded-lg text-sm font-semibold cursor-pointer transition-all ${
                                                data.enquiry_type === opt.id
                                                    ? 'bg-slate-900 text-white shadow-sm'
                                                    : 'text-slate-700 hover:text-slate-900'
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="enq-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        Full Name *
                                    </label>
                                    <input
                                        id="enq-name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        placeholder="Your name"
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                    />
                                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="enq-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        Phone Number *
                                    </label>
                                    <input
                                        id="enq-phone"
                                        type="tel"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        required
                                        placeholder="+91 98..."
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                    />
                                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="enq-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        Email (optional)
                                    </label>
                                    <input
                                        id="enq-email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="you@example.com"
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                    />
                                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                                </div>

                                {data.enquiry_type === 'membership' ? (
                                    <div>
                                        <label htmlFor="enq-plan" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                            Preferred Plan
                                        </label>
                                        <select
                                            id="enq-plan"
                                            value={data.membership_plan_id}
                                            onChange={(e) => setData('membership_plan_id', e.target.value)}
                                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                        >
                                            <option value="">Select a plan</option>
                                            {plans.map((p) => (
                                                <option key={p.id} value={String(p.id)}>
                                                    {p.name} — {p.duration_label} ({p.formatted_price})
                                                </option>
                                            ))}
                                        </select>
                                        {errors.membership_plan_id && (
                                            <p className="text-xs text-red-600 mt-1">{errors.membership_plan_id}</p>
                                        )}
                                    </div>
                                ) : data.enquiry_type === 'trial' ? (
                                    <div>
                                        <label htmlFor="enq-date" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                            Preferred Trial Date
                                        </label>
                                        <input
                                            id="enq-date"
                                            type="date"
                                            value={data.preferred_date}
                                            onChange={(e) => setData('preferred_date', e.target.value)}
                                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                        />
                                        {errors.preferred_date && (
                                            <p className="text-xs text-red-600 mt-1">{errors.preferred_date}</p>
                                        )}
                                    </div>
                                ) : (
                                    <div>
                                        <label htmlFor="enq-program" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                            Program Interest
                                        </label>
                                        <select
                                            id="enq-program"
                                            value={data.program_interest}
                                            onChange={(e) => setData('program_interest', e.target.value)}
                                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                        >
                                            <option value="">Select a program</option>
                                            {programs.map((pr) => (
                                                <option key={pr.id} value={pr.name}>
                                                    {pr.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label htmlFor="enq-goal" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                    What brings you to the gym? (Goal)
                                </label>
                                <select
                                    id="enq-goal"
                                    value={data.goal}
                                    onChange={(e) => setData('goal', e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                >
                                    <option value="">Select a fitness goal (optional)</option>
                                    {goalPages.map((g) => (
                                        <option key={g.slug} value={g.title}>
                                            {g.title}
                                        </option>
                                    ))}
                                </select>
                                {errors.goal && <p className="text-xs text-red-600 mt-1">{errors.goal}</p>}
                            </div>

                            <div>
                                <label htmlFor="enq-message" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                    Message / Goals (optional)
                                </label>
                                <textarea
                                    id="enq-message"
                                    rows={4}
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Tell us about your fitness goals or preferred timing..."
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="btn-gym-primary w-full py-3.5 text-base cursor-pointer disabled:opacity-60"
                            >
                                {processing
                                    ? 'Submitting...'
                                    : data.enquiry_type === 'trial'
                                    ? 'Request Free Trial'
                                    : 'Submit Enquiry'}
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
