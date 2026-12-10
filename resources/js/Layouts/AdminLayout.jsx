import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    CreditCard,
    ExternalLink,
    FileText,
    Globe,
    LayoutDashboard,
    LogOut,
    Mail,
    Menu,
    MessageSquare,
    Palette,
    Search,
    ShieldCheck,
    Users,
    X,
} from 'lucide-react';

export default function AdminLayout({ title = 'Admin Dashboard', children, newInquiriesCount = null }) {
    const { auth, site, flash } = usePage().props;
    const currentUrl = usePage().url;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navGroups = [
        {
            heading: 'OVERVIEW',
            items: [
                { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
            ],
        },
        {
            heading: 'GYM OPERATIONS',
            items: [
                { label: 'Members', href: '/admin/members', icon: Users },
                { label: 'Fees & Payments', href: '/admin/payments', icon: CreditCard },
                { label: 'WhatsApp Reminders', href: '/admin/whatsapp', icon: MessageSquare },
                { label: 'Membership Plans', href: '/admin/plans', icon: FileText },
                {
                    label: 'Enquiries',
                    href: '/admin/enquiries',
                    icon: Mail,
                    badge: newInquiriesCount,
                },
            ],
        },
        {
            heading: 'WEBSITE BUILDER',
            items: [
                { label: 'Appearance & Theme', href: '/admin/appearance', icon: Palette },
                { label: 'Website Content', href: '/admin/content', icon: Globe },
                { label: 'SEO Manager', href: '/admin/seo', icon: Search },
            ],
        },
        {
            heading: 'SYSTEM',
            items: [
                { label: 'Email & Google SMTP', href: '/admin/mail', icon: ShieldCheck },
            ],
        },
    ];

    const isActive = (item) => {
        const path = currentUrl.split('?')[0];
        if (item.exact) {
            return path === item.href;
        }
        return path.startsWith(item.href);
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-[#0f172a] text-slate-300 w-64">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <Link href="/admin" className="flex items-center gap-2.5">
                    <img
                        src={site?.logo_path || '/media/soul-train-logo.png'}
                        alt={site?.gym_name || 'Soul Train'}
                        className="h-9 w-9 rounded-lg object-contain bg-white p-1"
                    />
                    <div className="leading-tight">
                        <div className="text-sm font-bold text-white truncate max-w-[155px]">
                            {site?.gym_name || 'Soul Train Gym'}
                        </div>
                        <div className="text-[11px] text-slate-400">Admin Control Panel</div>
                    </div>
                </Link>
                <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="lg:hidden text-slate-400 hover:text-white p-1"
                    aria-label="Close sidebar"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Admin Navigation">
                {navGroups.map((group) => (
                    <div key={group.heading}>
                        <div className="px-3 mb-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                            {group.heading}
                        </div>
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setSidebarOpen(false)}
                                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                            active
                                                ? 'bg-gradient-to-r from-red-600/90 to-red-700/80 text-white shadow-sm'
                                                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                                        }`}
                                    >
                                        <span className="flex items-center gap-2.5">
                                            <Icon className="w-4 h-4 shrink-0" />
                                            <span>{item.label}</span>
                                        </span>
                                        {typeof item.badge === 'number' && item.badge > 0 && (
                                            <span className="px-1.5 py-0.5 text-[11px] font-bold rounded bg-red-600 text-white">
                                                {item.badge}
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="p-3 border-t border-slate-800">
                <Link
                    href="/admin/logout"
                    method="post"
                    as="button"
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                </Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-100 flex">
            <Head>
                <title>{`${title} — ${site?.gym_name || 'The Soul Train Gym & Spa'}`}</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            {/* Desktop Sidebar */}
            <aside className="hidden lg:block shrink-0">
                <div className="sticky top-0 h-screen">
                    <SidebarContent />
                </div>
            </aside>

            {/* Mobile Sidebar Drawer */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                    <div
                        className="fixed inset-0 bg-slate-950/60"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <div className="relative z-10 h-full">
                        <SidebarContent />
                    </div>
                </div>
            )}

            <div className="flex-1 min-w-0 flex flex-col">
                <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700"
                            aria-label="Open navigation"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">{title}</h1>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">View Website</span>
                        </a>
                        <div className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                            {auth?.user?.name || 'Admin'}
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-5">
                    {flash?.success && (
                        <div role="status" className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 font-medium">
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900 font-medium">
                            {flash.error}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}
