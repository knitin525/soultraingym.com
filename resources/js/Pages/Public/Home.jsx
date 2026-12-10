import React from 'react';
import { Link, useForm, usePage } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import BeforeAfterSlider from '../../Components/BeforeAfterSlider';
import {
    Activity,
    Apple,
    ArrowRight,
    Award,
    Calendar,
    Camera,
    CheckCircle2,
    Clock,
    Compass,
    Dumbbell,
    HeartPulse,
    MapPin,
    Music,
    Phone,
    Shield,
    Sparkles,
    Star,
    UserCircle,
    Users,
} from 'lucide-react';

const iconMap = {
    dumbbell: Dumbbell,
    users: Users,
    music: Music,
    shield: Shield,
    apple: Apple,
    sparkles: Sparkles,
};

const goalIcons = {
    'manage-my-weight': Activity,
    'build-strength': Dumbbell,
    'improve-stamina': HeartPulse,
    'try-group-classes': Users,
};

export default function Home({
    content,
    aboutHighlights = [],
    goalPages = [],
    plans = [],
    programs = [],
    trainers = [],
    galleryItems = [],
    stories = [],
    visibleSections = [],
    navItems = [],
    seo = {},
}) {
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        enquiry_type: 'membership',
        name: '',
        phone: '',
        email: '',
        membership_plan_id: '',
        program_interest: '',
        goal: '',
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

    const hasApprovedHeroPhoto = Boolean(content.hero_image_path && String(content.hero_image_approved) === '1');
    const hasApprovedAboutPhoto = Boolean(content.about_image_path && String(content.about_image_approved) === '1');

    const renderSection = (sectionKey) => {
        switch (sectionKey) {
            case 'hero':
                return (
                    <section
                        key="hero"
                        id="hero"
                        className="relative py-6 sm:py-10 md:py-14 bg-gradient-to-b from-slate-100 via-white to-slate-50 border-b border-slate-200/80"
                    >
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                                <div className="lg:col-span-6 space-y-4">
                                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-950/5 text-blue-900 border border-blue-900/15">
                                        <MapPin className="w-3.5 h-3.5 text-amber-600" />
                                        {content.hero_brand_label || 'The Soul Train Gym & Spa · Sector 20, Panchkula'}
                                    </span>

                                    <h1 className="gym-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.08] tracking-tight">
                                        {content.hero_headline || 'Train under the open sky in Panchkula'}
                                    </h1>

                                    <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: 'var(--gym-text)' }}>
                                        {content.hero_subheadline}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-3 pt-1">
                                        <a
                                            href="#goal-selector"
                                            className="btn-gym-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base"
                                        >
                                            {content.hero_primary_cta || 'Find My Program'}
                                            <ArrowRight className="w-4 h-4" />
                                        </a>
                                        <Link
                                            href="/plans"
                                            className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                                        >
                                            {content.hero_secondary_cta || 'Explore Plans'}
                                        </Link>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-medium text-slate-600">
                                        <span className="inline-flex items-center gap-1.5">
                                            <CheckCircle2 className="w-4 h-4 text-blue-900" />
                                            12,000+ sq. ft. Rooftop
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Clock className="w-4 h-4 text-blue-900" />
                                            {content.contact_availability || 'Open seven days a week'}
                                        </span>
                                        <Link
                                            href="/enquire?type=trial"
                                            className="inline-flex items-center gap-1.5 text-blue-900 hover:underline font-semibold"
                                        >
                                            Book a Free Trial
                                        </Link>
                                    </div>
                                </div>

                                <div className="lg:col-span-6">
                                    {hasApprovedHeroPhoto ? (
                                        <div className="rounded-2xl overflow-hidden border-2 border-slate-900/10 bg-[#0f172a] p-2 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)]">
                                            <img
                                                src={content.hero_image_path}
                                                alt={content.gym_name || 'The Soul Train Gym & Spa rooftop training'}
                                                className="w-full h-[220px] sm:h-[340px] lg:h-[400px] object-cover rounded-xl"
                                            />
                                        </div>
                                    ) : (
                                        <div className="rounded-2xl border border-slate-800 bg-[#0f172a] text-white p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.28)] space-y-5 relative overflow-hidden">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                                                    Sector 20, Panchkula
                                                </span>
                                                <span className="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold">
                                                    Open 7 Days
                                                </span>
                                            </div>
                                            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug text-white">
                                                Open-Sky Rooftop &amp; Indoor Gym Floor
                                            </h2>
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                Strength &amp; cardio zones, Zumba, Bhangra &amp; Bollywood dance batches,
                                                combat training, everyday nutrition support and spa recovery.
                                            </p>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="rounded-xl bg-white/10 border border-white/10 p-3.5">
                                                    <div className="text-lg font-extrabold text-amber-400">12,000+ sq. ft.</div>
                                                    <div className="text-xs text-slate-300">Rooftop Facility</div>
                                                </div>
                                                <div className="rounded-xl bg-white/10 border border-white/10 p-3.5">
                                                    <div className="text-lg font-extrabold text-white">7 Days</div>
                                                    <div className="text-xs text-slate-300">Weekly Access</div>
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                                                {content.instagram_url && (
                                                    <a
                                                        href={content.instagram_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 text-amber-300 hover:underline font-semibold"
                                                    >
                                                        <Camera className="w-3.5 h-3.5" />
                                                        @thesoultraingym
                                                    </a>
                                                )}
                                                {content.google_maps_directions_url && (
                                                    <a
                                                        href={content.google_maps_directions_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white hover:underline font-semibold"
                                                    >
                                                        <MapPin className="w-3.5 h-3.5" />
                                                        Google Listing &amp; Photos
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                );

            case 'goals':
                return (
                    <section key="goals" id="goal-selector" className="py-10 sm:py-14 bg-white border-b border-slate-200/80">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                            <div className="max-w-2xl mb-7 sm:mb-9">
                                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-900">
                                    <Compass className="w-4 h-4 text-amber-500" />
                                    Start With Your Goal
                                </span>
                                <h2 className="gym-heading text-2xl sm:text-4xl font-extrabold mt-1">
                                    {content.goals_heading || 'What brings you to the gym?'}
                                </h2>
                                {content.goals_intro && (
                                    <p className="text-sm sm:text-base text-slate-600 mt-2">{content.goals_intro}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                                {goalPages.map((goal) => {
                                    const GoalIcon = goalIcons[goal.slug] || Dumbbell;
                                    return (
                                        <Link
                                            key={goal.slug}
                                            href={`/goals/${goal.slug}`}
                                            className="group rounded-2xl border-2 border-slate-200 hover:border-amber-500 bg-slate-50/70 hover:bg-white p-5 sm:p-6 transition-all shadow-xs hover:shadow-md flex flex-col justify-between gap-4"
                                        >
                                            <div className="space-y-3">
                                                <div className="w-11 h-11 rounded-xl bg-[#0f172a] text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                                                    <GoalIcon className="w-5 h-5" />
                                                </div>
                                                <h3 className="gym-heading text-lg sm:text-xl font-extrabold">
                                                    {goal.title}
                                                </h3>
                                                <p className="text-sm text-slate-600 leading-relaxed">
                                                    {goal.card_summary}
                                                </p>
                                            </div>
                                            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 group-hover:text-amber-700">
                                                Explore Options
                                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                );

            case 'about':
                return (
                    <section key="about" id="about" className="bg-white border-y border-slate-200/80">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 md:py-16">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                                <div className="lg:col-span-5 order-2 lg:order-1">
                                    {hasApprovedAboutPhoto ? (
                                        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-2 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.16)]">
                                            <img
                                                src={content.about_image_path}
                                                alt="Training at The Soul Train Gym & Spa"
                                                className="w-full h-[310px] sm:h-[360px] object-cover rounded-xl"
                                            />
                                        </div>
                                    ) : (
                                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7 space-y-4">
                                            <div className="text-xs font-bold uppercase tracking-wider text-blue-900">
                                                Facility Highlights
                                            </div>
                                            <div className="space-y-3">
                                                {aboutHighlights.map((item, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="rounded-xl bg-white border border-slate-200/80 p-4 flex items-center justify-between gap-4"
                                                    >
                                                        <span className="text-sm font-medium text-slate-500">{item.label}</span>
                                                        <span className="text-base font-bold text-slate-900 text-right">{item.value}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
                                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-900">
                                        About Us
                                    </span>
                                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold leading-tight">
                                        {content.about_heading || 'A closer look at Soul Train'}
                                    </h2>
                                    <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--gym-text)' }}>
                                        {content.about_body}
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                                        {(aboutHighlights.length > 0
                                            ? aboutHighlights.slice(0, 2)
                                            : [
                                                  { label: 'Facility Size', value: '12,000+ sq. ft.' },
                                                  { label: 'Schedule', value: 'Open 7 Days' },
                                              ]
                                        ).map((item, idx) => (
                                            <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-center sm:text-left">
                                                <div className="text-base font-extrabold text-blue-900">{item.value}</div>
                                                <div className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5">{item.label}</div>
                                            </div>
                                        ))}
                                        <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-center sm:text-left">
                                            <div className="text-base font-extrabold text-slate-900">Sector 20</div>
                                            <div className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5">Panchkula</div>
                                        </div>
                                    </div>

                                    <div className="pt-2 flex flex-wrap gap-3">
                                        <Link
                                            href="/about"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm sm:text-base font-semibold rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                                        >
                                            More About Us
                                        </Link>
                                        <Link
                                            href="/facilities"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm sm:text-base font-semibold rounded-[10px] border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
                                        >
                                            Explore Facilities &amp; Programs
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-slate-200/80 bg-slate-50/50">
                            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x md:divide-slate-200">
                                <div className="md:pr-4">
                                    <div className="text-2xl sm:text-3xl font-extrabold text-blue-900">12,000+</div>
                                    <div className="text-xs text-slate-500 mt-0.5">Sq. ft. rooftop facility</div>
                                </div>
                                <div className="md:px-6">
                                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">7 Days</div>
                                    <div className="text-xs text-slate-500 mt-0.5">Open every week</div>
                                </div>
                                <div className="md:px-6">
                                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{programs.length || 5}</div>
                                    <div className="text-xs text-slate-500 mt-0.5">Core training programs</div>
                                </div>
                                <div className="md:pl-6">
                                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{plans.length || 3}</div>
                                    <div className="text-xs text-slate-500 mt-0.5">Flexible membership plans</div>
                                </div>
                            </div>
                        </div>
                    </section>
                );

            case 'programs':
                return (
                    <section key="programs" id="programs" className="py-12 md:py-16">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                                <div className="max-w-2xl">
                                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-900">
                                        Facilities &amp; Programs
                                    </span>
                                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold mt-1">
                                        {content.programs_heading || 'Find your way to train'}
                                    </h2>
                                    {content.programs_intro && (
                                        <p className="text-base sm:text-lg mt-2.5 text-slate-600">{content.programs_intro}</p>
                                    )}
                                </div>
                                <Link href="/facilities" className="text-sm font-semibold text-blue-900 hover:underline shrink-0">
                                    View All Programs →
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {programs.map((prog, idx) => {
                                    const Icon = iconMap[prog.icon] || Dumbbell;
                                    return (
                                        <div
                                            key={prog.id}
                                            className="relative rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                                        >
                                            {prog.image_path && (
                                                <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                                                    <img
                                                        src={prog.image_path}
                                                        alt={prog.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <span className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-[#0f172a]/90 text-amber-400 flex items-center justify-center shadow">
                                                        <Icon className="w-4 h-4" />
                                                    </span>
                                                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-white/90 text-slate-900 text-xs font-extrabold">
                                                        {String(idx + 1).padStart(2, '0')}
                                                    </span>
                                                </div>
                                            )}
                                            <div className="p-6 flex-1 flex flex-col justify-between">
                                                <div>
                                                    {!prog.image_path && (
                                                        <div className="flex items-center justify-between mb-4">
                                                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                                                                <Icon className="w-6 h-6" />
                                                            </div>
                                                            <span className="text-2xl font-extrabold text-slate-200/80 select-none">
                                                                {String(idx + 1).padStart(2, '0')}
                                                            </span>
                                                        </div>
                                                    )}
                                                    <h3 className="gym-heading text-xl font-bold mb-2">{prog.name}</h3>
                                                    <p className="text-[15px] text-slate-600 leading-relaxed">{prog.summary}</p>
                                                </div>
                                                {prog.schedule_note && (
                                                    <div className="mt-4 pt-3 border-t border-slate-100 text-sm font-semibold text-slate-500">
                                                        {prog.schedule_note}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                );

            case 'memberships':
                return (
                    <section key="memberships" id="memberships" className="py-12 md:py-16 bg-slate-100/80 border-y border-slate-200/70">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                                <div className="max-w-2xl">
                                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-900">
                                        Membership Plans
                                    </span>
                                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold mt-1">
                                        {content.memberships_heading || 'Choose your membership'}
                                    </h2>
                                    {content.memberships_intro && (
                                        <p className="text-base sm:text-lg mt-2.5 text-slate-600">{content.memberships_intro}</p>
                                    )}
                                </div>
                                <Link href="/plans" className="text-sm font-semibold text-blue-900 hover:underline shrink-0">
                                    Compare All Plans →
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                                {plans.map((plan) => (
                                    <div
                                        key={plan.id}
                                        className={`relative rounded-2xl bg-white p-7 flex flex-col justify-between transition-shadow ${
                                            plan.is_popular
                                                ? 'border-2 border-amber-500 shadow-xl'
                                                : 'border border-slate-200 shadow-sm'
                                        }`}
                                    >
                                        {plan.is_popular && (
                                            <span className="absolute -top-3.5 right-5 px-3.5 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wide shadow">
                                                Most Popular
                                            </span>
                                        )}

                                        <div>
                                            <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                                                {plan.duration_label}
                                            </div>
                                            <h3 className="gym-heading text-2xl font-extrabold mt-1">{plan.name}</h3>
                                            <div className="mt-3 flex items-baseline gap-1.5">
                                                <span className="text-4xl font-extrabold text-slate-900">
                                                    {plan.formatted_price}
                                                </span>
                                                <span className="text-sm sm:text-base text-slate-500">/ {plan.duration_label}</span>
                                            </div>
                                            {plan.description && (
                                                <p className="text-[15px] text-slate-600 mt-3">{plan.description}</p>
                                            )}

                                            <ul className="mt-5 space-y-2.5 text-[15px] text-slate-700">
                                                {(plan.inclusions || []).map((inc, i) => (
                                                    <li key={i} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                                                        <span>{inc}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            {plan.support_note && (
                                                <div className="mt-4 rounded-lg bg-blue-50 border border-blue-200/80 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900">
                                                    {plan.support_note}
                                                </div>
                                            )}
                                        </div>

                                        <Link
                                            href={`/enquire?plan=${plan.id}`}
                                            className={`mt-6 w-full py-3 px-4 text-center text-sm sm:text-base font-semibold rounded-[10px] transition-colors ${
                                                plan.is_popular
                                                    ? 'btn-gym-primary'
                                                    : 'border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
                                            }`}
                                        >
                                            Select Plan
                                        </Link>
                                    </div>
                                ))}
                            </div>

                            {content.membership_notice && (
                                <div className="mt-6 rounded-xl bg-white border border-slate-200 px-5 py-3.5 text-sm text-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                    <span>
                                        <strong className="text-slate-900">Notice:</strong> {content.membership_notice}
                                    </span>
                                    <Link
                                        href="/enquire?type=trial"
                                        className="text-sm font-semibold text-blue-900 hover:underline shrink-0"
                                    >
                                        Prefer a free trial first?
                                    </Link>
                                </div>
                            )}
                        </div>
                    </section>
                );

            case 'trainers':
                return (
                    <section key="trainers" id="trainers" className="py-12 md:py-16">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                                <div className="max-w-2xl">
                                    <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                                        Coaching Team
                                    </span>
                                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold mt-1">
                                        {content.trainers_heading || 'Meet our trainers'}
                                    </h2>
                                    {content.trainers_intro && (
                                        <p className="text-base mt-2 text-slate-600">{content.trainers_intro}</p>
                                    )}
                                </div>
                                <Link href="/trainers" className="text-sm font-semibold text-blue-900 hover:underline shrink-0">
                                    All Trainers →
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {trainers.map((trainer) => (
                                    <div key={trainer.id} className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
                                        {trainer.photo_path ? (
                                            <img
                                                src={trainer.photo_path}
                                                alt={trainer.name}
                                                className="w-full h-56 object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-40 bg-slate-100 flex items-center justify-center text-slate-400">
                                                <UserCircle className="w-16 h-16" />
                                            </div>
                                        )}
                                        <div className="p-5">
                                            <h3 className="gym-heading text-lg font-bold">{trainer.name}</h3>
                                            <div className="text-xs font-semibold text-blue-900 uppercase tracking-wide mt-0.5">
                                                {trainer.specialty}
                                            </div>
                                            {trainer.bio && (
                                                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{trainer.bio}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                );

            case 'gallery':
                return (
                    <section key="gallery" id="gallery" className="py-12 md:py-16 bg-white border-y border-slate-200/70">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                                        Gallery &amp; Instagram
                                    </span>
                                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold mt-1">
                                        {content.gallery_heading || 'Inside Soul Train'}
                                    </h2>
                                    {content.gallery_copy && (
                                        <p className="text-base mt-2 text-slate-600 max-w-xl">{content.gallery_copy}</p>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-3 shrink-0">
                                    <Link href="/gallery" className="px-4 py-2.5 rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white text-sm font-semibold transition-colors">
                                        Open Gallery
                                    </Link>
                                    {content.instagram_url && (
                                        <a
                                            href={content.instagram_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-gym-outline inline-flex items-center gap-2 px-4 py-2.5 text-sm"
                                        >
                                            <Camera className="w-4 h-4" />
                                            {content.gallery_instagram_cta || 'View @thesoultraingym on Instagram'}
                                        </a>
                                    )}
                                </div>
                            </div>

                            {galleryItems.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {galleryItems.map((item) => (
                                        <div key={item.id} className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 shadow-sm">
                                            {item.image_path ? (
                                                <img
                                                    src={item.image_path}
                                                    alt={item.alt_text || item.title || 'Soul Train Gym'}
                                                    className="w-full h-56 object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-44 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 flex flex-col justify-between">
                                                    <Camera className="w-7 h-7 text-amber-400" />
                                                    <div>
                                                        <div className="font-bold text-base">{item.title || 'Instagram Post'}</div>
                                                        {item.instagram_url && (
                                                            <a
                                                                href={item.instagram_url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-1 text-xs text-amber-300 hover:underline mt-2"
                                                            >
                                                                Open on Instagram <ArrowRight className="w-3.5 h-3.5" />
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                            {(item.caption || item.instagram_url) && (
                                                <div className="p-4 flex items-center justify-between gap-3 bg-white">
                                                    <span className="text-sm text-slate-700">{item.caption || item.title}</span>
                                                    {item.instagram_url && item.image_path && (
                                                        <a
                                                            href={item.instagram_url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-xs font-semibold text-blue-900 hover:underline shrink-0"
                                                        >
                                                            View Post
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                                    <Camera className="w-8 h-8 text-blue-900 mx-auto mb-2" />
                                    <p className="text-sm text-slate-600">
                                        Follow <span className="font-semibold text-slate-900">@thesoultraingym</span> on Instagram for rooftop training updates, dance batches and community sessions.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>
                );

            case 'stories':
                return (
                    <section key="stories" id="stories" className="py-12 md:py-16">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                                <div className="max-w-2xl">
                                    <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                                        Verified Member Stories
                                    </span>
                                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold mt-1">
                                        {content.stories_heading || 'Before & After Member Stories'}
                                    </h2>
                                    {content.stories_intro && (
                                        <p className="text-base mt-2 text-slate-600">{content.stories_intro}</p>
                                    )}
                                </div>
                                <Link href="/before-after" className="text-sm font-semibold text-blue-900 hover:underline shrink-0">
                                    View Before &amp; After Page →
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {stories.slice(0, 3).map((story) => (
                                    <div key={story.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4">
                                        <div className="space-y-3">
                                            {(story.before_image_path || story.after_image_path) && (
                                                <BeforeAfterSlider
                                                    beforeImage={story.before_image_path}
                                                    afterImage={story.after_image_path}
                                                    beforeDate={story.before_date}
                                                    afterDate={story.after_date}
                                                    memberName={story.member_name}
                                                    heightClass="h-56"
                                                />
                                            )}
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                {story.milestone ? (
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-slate-900 text-xs font-bold">
                                                        <Award className="w-3.5 h-3.5 text-amber-600" />
                                                        {story.milestone}
                                                    </span>
                                                ) : (
                                                    <div className="flex gap-1 text-amber-500">
                                                        {Array.from({ length: story.rating || 5 }).map((_, i) => (
                                                            <Star key={i} className="w-4 h-4 fill-current" />
                                                        ))}
                                                    </div>
                                                )}
                                                {(story.before_date || story.after_date) && (
                                                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                                                        <Calendar className="w-3 h-3" />
                                                        {story.before_date ? String(story.before_date).slice(0, 10) : ''}
                                                        {story.before_date && story.after_date ? ' → ' : ''}
                                                        {story.after_date ? String(story.after_date).slice(0, 10) : ''}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-slate-700 leading-relaxed">“{story.quote}”</p>
                                        </div>
                                        <div className="pt-3 border-t border-slate-100">
                                            <div className="font-bold text-sm text-slate-900">{story.member_name}</div>
                                            {story.since_label && (
                                                <div className="text-xs text-slate-500">{story.since_label}</div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                );

            case 'contact':
                return (
                    <section key="contact" id="contact" className="py-14 md:py-20 bg-slate-50/70 border-t border-slate-200/80">
                        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                                <div className="max-w-2xl">
                                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-900">
                                        Visit &amp; Contact
                                    </span>
                                    <h2 className="gym-heading text-3xl sm:text-4xl font-extrabold mt-1">
                                        {content.contact_heading || 'Visit the gym in Panchkula'}
                                    </h2>
                                    {content.contact_copy && (
                                        <p className="text-base sm:text-lg mt-2 text-slate-600">{content.contact_copy}</p>
                                    )}
                                </div>
                                <Link href="/contact" className="text-sm font-semibold text-blue-900 hover:underline shrink-0">
                                    Contact Page →
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                                <div className="lg:col-span-5 flex flex-col gap-5">
                                    <div className="rounded-2xl bg-[#0f172a] text-white p-6 sm:p-7 space-y-5 shadow-md">
                                        <div className="flex items-start gap-3.5">
                                            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                                                <MapPin className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Location</div>
                                                <div className="text-base font-bold text-white mt-0.5">
                                                    {content.contact_location || 'Sector 20, Panchkula'}
                                                </div>
                                                {content.contact_address && (
                                                    <div className="text-sm text-slate-300 mt-0.5">{content.contact_address}</div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3.5">
                                            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                                                <Phone className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone</div>
                                                <a
                                                    href={`tel:${(content.contact_phone || '+919779972899').replace(/\s+/g, '')}`}
                                                    className="text-base font-bold text-white hover:text-blue-300 mt-0.5 inline-block"
                                                >
                                                    {content.contact_phone || '+91 97799 72899'}
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3.5">
                                            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                                                <Clock className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Availability</div>
                                                <div className="text-base font-bold text-white mt-0.5">
                                                    {content.contact_availability || 'Open seven days a week'}
                                                </div>
                                                {content.contact_timings && (
                                                    <div className="text-sm text-slate-300 mt-0.5">{content.contact_timings}</div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-3 pt-2">
                                            <a
                                                href={`tel:${(content.contact_phone || '+919779972899').replace(/\s+/g, '')}`}
                                                className="btn-gym-primary flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm"
                                            >
                                                <Phone className="w-4 h-4" />
                                                Call Now
                                            </a>
                                            {content.google_maps_directions_url && (
                                                <a
                                                    href={content.google_maps_directions_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-600 text-white hover:bg-slate-800 text-sm font-semibold transition-colors"
                                                >
                                                    <MapPin className="w-4 h-4" />
                                                    Directions
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    {content.google_maps_embed_url && (
                                        <div className="flex-1 min-h-[250px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                                            <iframe
                                                title="The Soul Train Gym & Spa Location Map"
                                                src={content.google_maps_embed_url}
                                                className="w-full h-full min-h-[250px] border-0"
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div id="enquiry-form" className="lg:col-span-7">
                                    <div className="h-full rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 shadow-sm flex flex-col justify-between">
                                        <div>
                                            <h3 className="gym-heading text-2xl font-extrabold">
                                                Send an Enquiry or Book a Free Trial
                                            </h3>
                                            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                                                Choose your enquiry type below. Our Sector 20 team will call you back.
                                            </p>

                                            {flash?.success && (
                                                <div
                                                    role="status"
                                                    className="mt-4 rounded-xl bg-slate-900 text-white px-4 py-3 text-sm font-medium border-l-4 border-amber-500"
                                                >
                                                    {flash.success}
                                                </div>
                                            )}

                                            <form onSubmit={submitEnquiry} className="mt-6 space-y-5">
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
                                                        <label htmlFor="home-enq-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                            Full Name *
                                                        </label>
                                                        <input
                                                            id="home-enq-name"
                                                            type="text"
                                                            value={data.name}
                                                            onChange={(e) => setData('name', e.target.value)}
                                                            required
                                                            placeholder="Your name"
                                                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px]"
                                                        />
                                                        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                                                    </div>
                                                    <div>
                                                        <label htmlFor="home-enq-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                            Phone Number *
                                                        </label>
                                                        <input
                                                            id="home-enq-phone"
                                                            type="tel"
                                                            value={data.phone}
                                                            onChange={(e) => setData('phone', e.target.value)}
                                                            required
                                                            placeholder="+91 98..."
                                                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px]"
                                                        />
                                                        {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div>
                                                        <label htmlFor="home-enq-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                            Email (optional)
                                                        </label>
                                                        <input
                                                            id="home-enq-email"
                                                            type="email"
                                                            value={data.email}
                                                            onChange={(e) => setData('email', e.target.value)}
                                                            placeholder="you@example.com"
                                                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px]"
                                                        />
                                                    </div>

                                                    {data.enquiry_type === 'membership' ? (
                                                        <div>
                                                            <label htmlFor="home-enq-plan" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                                Preferred Plan
                                                            </label>
                                                            <select
                                                                id="home-enq-plan"
                                                                value={data.membership_plan_id}
                                                                onChange={(e) => setData('membership_plan_id', e.target.value)}
                                                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] bg-white"
                                                            >
                                                                <option value="">Select a plan</option>
                                                                {plans.map((p) => (
                                                                    <option key={p.id} value={String(p.id)}>
                                                                        {p.name} — {p.duration_label} ({p.formatted_price})
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    ) : data.enquiry_type === 'trial' ? (
                                                        <div>
                                                            <label htmlFor="home-enq-date" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                                Preferred Trial Date
                                                            </label>
                                                            <input
                                                                id="home-enq-date"
                                                                type="date"
                                                                value={data.preferred_date}
                                                                onChange={(e) => setData('preferred_date', e.target.value)}
                                                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px]"
                                                            />
                                                        </div>
                                                    ) : (
                                                        <div>
                                                            <label htmlFor="home-enq-prog" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                                Program Interest
                                                            </label>
                                                            <select
                                                                id="home-enq-prog"
                                                                value={data.program_interest}
                                                                onChange={(e) => setData('program_interest', e.target.value)}
                                                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] bg-white"
                                                            >
                                                                <option value="">Select a program</option>
                                                                {programs.map((pr) => (
                                                                    <option key={pr.id} value={pr.name}>{pr.name}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    )}
                                                </div>

                                                <div>
                                                    <label htmlFor="home-enq-goal" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                        What brings you to the gym? (Goal)
                                                    </label>
                                                    <select
                                                        id="home-enq-goal"
                                                        value={data.goal}
                                                        onChange={(e) => setData('goal', e.target.value)}
                                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px] bg-white"
                                                    >
                                                        <option value="">Select a fitness goal (optional)</option>
                                                        {goalPages.map((g) => (
                                                            <option key={g.slug} value={g.title}>{g.title}</option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div>
                                                    <label htmlFor="home-enq-msg" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                        Message / Goals (optional)
                                                    </label>
                                                    <textarea
                                                        id="home-enq-msg"
                                                        rows={4}
                                                        value={data.message}
                                                        onChange={(e) => setData('message', e.target.value)}
                                                        placeholder="Tell us about your fitness goals or preferred timing..."
                                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-[15px]"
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
                                </div>
                            </div>
                        </div>
                    </section>
                );

            default:
                return null;
        }
    };

    return (
        <PublicLayout content={content} navItems={navItems} programs={programs} seo={seo}>
            {visibleSections.map((sec) => renderSection(sec.key))}

            <section className="bg-[#0f172a] text-white py-14">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 text-center space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                        Train on the rooftop<span className="text-amber-400">.</span>
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto">
                        Visit The Soul Train Gym &amp; Spa in Sector 20, Panchkula or book a free trial session with our team.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/enquire"
                            className="btn-gym-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                        >
                            {content.hero_primary_cta || 'Enquire About Membership'}
                        </Link>
                        <Link
                            href="/enquire?type=trial"
                            className="px-6 py-3 rounded-lg border border-slate-600 text-sm font-semibold text-white hover:bg-slate-800"
                        >
                            Book Free Trial
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
