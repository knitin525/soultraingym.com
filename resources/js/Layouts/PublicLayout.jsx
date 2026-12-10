import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { Camera, Clock, MapPin, Menu, Phone, UserCircle, X } from 'lucide-react';

function getContrastButtonText(hex) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#') || (hex.length !== 7 && hex.length !== 4)) {
        return '#0f172a';
    }
    const full = hex.length === 4
        ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
        : hex;
    const r = parseInt(full.slice(1, 3), 16);
    const g = parseInt(full.slice(3, 5), 16);
    const b = parseInt(full.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.58 ? '#0f172a' : '#ffffff';
}

export default function PublicLayout({
    content = {},
    navItems = [],
    programs = [],
    seo = {},
    children,
}) {
    const page = usePage();
    const { site } = page.props;
    const currentPath = (page.url || '/').split('?')[0];
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const primaryColor = site?.primary_color || '#1d4ed8';
    const themeVars = {
        '--gym-primary': primaryColor,
        '--gym-btn-text': getContrastButtonText(primaryColor),
        '--gym-secondary': site?.secondary_color || '#0f172a',
        '--gym-accent': site?.accent_color || '#dc2626',
        '--gym-bg': site?.theme_mode === 'dark' ? '#0f172a' : (site?.bg_color || '#f8fafc'),
        '--gym-surface': site?.theme_mode === 'dark' ? '#1e293b' : '#ffffff',
        '--gym-heading': site?.theme_mode === 'dark' ? '#f8fafc' : (site?.heading_color || '#0f172a'),
        '--gym-text': site?.theme_mode === 'dark' ? '#cbd5e1' : (site?.text_color || '#334155'),
        '--gym-btn-radius': site?.button_radius || '10px',
        '--gym-font-heading': `${site?.font_heading || 'Montserrat'}, sans-serif`,
        '--gym-font-body': `${site?.font_body || 'Inter'}, sans-serif`,
    };

    const isActive = (href) => {
        if (href === '/') return currentPath === '/';
        return currentPath === href || currentPath.startsWith(href + '/');
    };

    return (
        <div style={themeVars} className="min-h-screen flex flex-col overflow-x-clip">
            <Head>
                <title>{seo.title || 'The Soul Train Gym & Spa'}</title>
                <meta name="description" content={seo.description || ''} />
                {seo.keywords && <meta name="keywords" content={seo.keywords} />}
                {seo.canonical && <link rel="canonical" href={seo.canonical} />}
                <script type="application/ld+json">{JSON.stringify(seo.schema || {})}</script>
            </Head>

            <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-xs">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-24 flex items-center justify-between gap-4">
                    <Link href="/" className="flex items-center shrink-0" aria-label={site?.gym_name || 'The Soul Train Gym & Spa'}>
                        <img
                            src={site?.logo_path || '/media/soul-train-logo.png'}
                            alt={site?.gym_name || 'The Soul Train Gym & Spa'}
                            className="h-[68px] sm:h-[78px] w-auto object-contain"
                        />
                    </Link>

                    <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary Navigation">
                        {navItems.map((item) => (
                            <Link
                                key={item.key}
                                href={item.href}
                                className={`px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-[14px] font-semibold whitespace-nowrap transition-colors ${
                                    isActive(item.href)
                                        ? 'text-blue-900 bg-blue-50'
                                        : 'text-slate-700 hover:text-blue-900 hover:bg-slate-100'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                        <Link
                            href="/member/login"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-[10px] border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                        >
                            <UserCircle className="w-4 h-4" />
                            Member Portal
                        </Link>
                        <Link
                            href="/enquire"
                            className="btn-gym-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold"
                        >
                            Join Now
                        </Link>
                    </div>

                    <div className="flex lg:hidden items-center gap-2">
                        <Link
                            href="/enquire"
                            className="btn-gym-primary px-3.5 py-2 text-sm font-semibold"
                        >
                            Join Now
                        </Link>
                        <button
                            type="button"
                            aria-label="Toggle navigation menu"
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            className="p-2 rounded-lg border border-slate-200 text-slate-700"
                        >
                            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.key}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                                    isActive(item.href) ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="pt-2 border-t border-slate-100 flex gap-2">
                            <Link
                                href="/member/login"
                                className="flex-1 text-center py-2 text-xs font-semibold rounded-lg border-2 border-slate-900 text-slate-900"
                            >
                                Member Portal
                            </Link>
                            <Link
                                href="/admin/login"
                                className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600"
                            >
                                Staff
                            </Link>
                        </div>
                    </div>
                )}
            </header>
            <div className="h-24 shrink-0" aria-hidden="true" />

            <main className="flex-1">{children}</main>

            <footer className="bg-[#0f172a] text-slate-300 border-t-4 border-blue-600">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4 space-y-5">
                        <Link href="/" className="inline-block">
                            <img
                                src="/media/soul-train-logo-white.png"
                                alt={site?.gym_name || 'The Soul Train Gym & Spa'}
                                className="h-[108px] w-auto object-contain"
                            />
                        </Link>
                        <p className="text-base sm:text-[17px] text-slate-300 leading-relaxed max-w-sm">
                            {content.footer_about}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            {content.instagram_url && (
                                <a
                                    href={content.instagram_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                                >
                                    <Camera className="w-4 h-4" />
                                    @thesoultraingym
                                </a>
                            )}
                            <Link
                                href="/member/login"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-blue-500 text-white text-sm font-semibold transition-colors"
                            >
                                <UserCircle className="w-4 h-4" />
                                Member Portal
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-3.5">
                        <div className="text-sm font-bold uppercase tracking-widest text-blue-400">Explore</div>
                        <ul className="space-y-3 text-base">
                            {navItems.map((item) => (
                                <li key={item.key}>
                                    <Link href={item.href} className="text-slate-300 hover:text-white transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3 space-y-3.5">
                        <div className="text-sm font-bold uppercase tracking-widest text-blue-400">Programs</div>
                        <ul className="space-y-3 text-base">
                            {programs.slice(0, 5).map((prog) => (
                                <li key={prog.id}>
                                    <Link href="/facilities" className="text-slate-300 hover:text-white transition-colors">
                                        {prog.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3 space-y-3.5">
                        <div className="text-sm font-bold uppercase tracking-widest text-blue-400">Visit &amp; Contact</div>
                        <div className="space-y-3.5 text-base text-slate-300">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                                <span>{content.contact_address || content.contact_location || 'Sector 20, Panchkula'}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                                <a
                                    href={`tel:${(content.contact_phone || '+919779972899').replace(/\s+/g, '')}`}
                                    className="font-semibold text-white hover:text-blue-300"
                                >
                                    {content.contact_phone || '+91 97799 72899'}
                                </a>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                                <span>{content.contact_timings || content.contact_availability || 'Open seven days a week'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800/90 bg-slate-950/40">
                    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 text-sm text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
                        <span>© {new Date().getFullYear()} {content.footer_copyright || 'The Soul Train Gym & Spa. All rights reserved.'}</span>
                        <div className="flex items-center gap-4">
                            <Link href="/member/login" className="hover:text-white transition-colors">
                                Member Portal
                            </Link>
                            <Link href="/admin/login" className="hover:text-white transition-colors">
                                Staff Login
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
