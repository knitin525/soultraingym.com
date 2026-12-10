<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\MailConfigurator;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public function appearance(): Response
    {
        $settings = SiteSetting::allAsMap();
        $sections = json_decode($settings['homepage_sections'] ?? '[]', true) ?: [];
        usort($sections, fn ($a, $b) => ($a['order'] ?? 0) <=> ($b['order'] ?? 0));

        return Inertia::render('Admin/Appearance', [
            'settings' => $settings,
            'sections' => $sections,
        ]);
    }

    public function updateAppearance(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'gym_name' => ['required', 'string', 'max:120'],
            'tagline' => ['nullable', 'string', 'max:200'],
            'primary_color' => ['required', 'string', 'max:20'],
            'secondary_color' => ['required', 'string', 'max:20'],
            'accent_color' => ['required', 'string', 'max:20'],
            'bg_color' => ['required', 'string', 'max:20'],
            'heading_color' => ['required', 'string', 'max:20'],
            'text_color' => ['required', 'string', 'max:20'],
            'button_radius' => ['required', 'string', 'max:20'],
            'font_heading' => ['required', 'string', 'max:60'],
            'font_body' => ['required', 'string', 'max:60'],
            'theme_mode' => ['required', 'in:light,dark'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'homepage_sections' => ['nullable', 'array'],
        ]);

        $pairs = collect($validated)->except(['logo', 'homepage_sections'])->toArray();

        if ($request->hasFile('logo')) {
            $pairs['logo_path'] = '/storage/' . $request->file('logo')->store('uploads/branding', 'public');
        }

        if (isset($validated['homepage_sections'])) {
            $pairs['homepage_sections'] = json_encode(array_values($validated['homepage_sections']));
        }

        SiteSetting::setMany($pairs, 'appearance');

        return back()->with('success', 'Appearance and section order saved.');
    }

    public function restoreAppearance(): RedirectResponse
    {
        $defaultSections = [
            ['key' => 'hero', 'label' => 'Hero', 'enabled' => true, 'order' => 1],
            ['key' => 'goals', 'label' => 'What Brings You to the Gym?', 'enabled' => true, 'order' => 2],
            ['key' => 'about', 'label' => 'About', 'enabled' => true, 'order' => 3],
            ['key' => 'programs', 'label' => 'Facilities & Programs', 'enabled' => true, 'order' => 4],
            ['key' => 'memberships', 'label' => 'Memberships', 'enabled' => true, 'order' => 5],
            ['key' => 'trainers', 'label' => 'Trainers', 'enabled' => true, 'order' => 6],
            ['key' => 'gallery', 'label' => 'Gallery & Instagram', 'enabled' => true, 'order' => 7],
            ['key' => 'stories', 'label' => 'Before & After Stories', 'enabled' => true, 'order' => 8],
            ['key' => 'contact', 'label' => 'Visit & Contact', 'enabled' => true, 'order' => 9],
        ];

        SiteSetting::setMany([
            'primary_color' => '#1d4ed8',
            'secondary_color' => '#0f172a',
            'accent_color' => '#dc2626',
            'bg_color' => '#f8fafc',
            'heading_color' => '#0f172a',
            'text_color' => '#334155',
            'button_radius' => '10px',
            'font_heading' => 'Montserrat',
            'font_body' => 'Inter',
            'theme_mode' => 'light',
            'homepage_sections' => json_encode($defaultSections),
        ], 'appearance');

        return back()->with('success', 'Default appearance and section order restored.');
    }

    public function seo(): Response
    {
        return Inertia::render('Admin/Seo', [
            'settings' => SiteSetting::allAsMap(),
        ]);
    }

    public function updateSeo(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'seo_title' => ['required', 'string', 'max:160'],
            'seo_description' => ['required', 'string', 'max:320'],
            'seo_keywords' => ['nullable', 'string', 'max:300'],
        ]);

        SiteSetting::setMany($validated, 'seo');
        return back()->with('success', 'SEO settings updated.');
    }

    public function mail(): Response
    {
        $settings = SiteSetting::allAsMap();
        return Inertia::render('Admin/MailSettings', [
            'settings' => [
                'mail_mailer' => $settings['mail_mailer'] ?? 'log',
                'mail_host' => $settings['mail_host'] ?? '',
                'mail_port' => $settings['mail_port'] ?? '587',
                'mail_username' => $settings['mail_username'] ?? '',
                'mail_encryption' => $settings['mail_encryption'] ?? 'tls',
                'mail_from_address' => $settings['mail_from_address'] ?? 'noreply@soultraingym.com',
                'mail_from_name' => $settings['mail_from_name'] ?? 'The Soul Train Gym & Spa',
                'enquiry_notify_email' => $settings['enquiry_notify_email'] ?? '',
                'has_password' => !empty($settings['mail_password_encrypted']),
            ],
        ]);
    }

    public function updateMail(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'mail_mailer' => ['required', 'in:log,smtp'],
            'mail_host' => ['nullable', 'string', 'max:200'],
            'mail_port' => ['nullable', 'integer', 'min:1', 'max:65535'],
            'mail_username' => ['nullable', 'string', 'max:200'],
            'mail_password' => ['nullable', 'string', 'max:200'],
            'mail_encryption' => ['nullable', 'in:tls,ssl,none'],
            'mail_from_address' => ['required', 'email', 'max:160'],
            'mail_from_name' => ['required', 'string', 'max:120'],
            'enquiry_notify_email' => ['nullable', 'email', 'max:160'],
        ]);

        $pairs = collect($validated)->except('mail_password')->toArray();
        SiteSetting::setMany($pairs, 'mail');

        if (!empty($validated['mail_password'])) {
            SiteSetting::setEncrypted('mail_password_encrypted', $validated['mail_password'], 'mail');
        }

        return back()->with('success', 'Email & SMTP settings saved.');
    }

    public function testMail(Request $request): RedirectResponse
    {
        $request->validate(['test_email' => ['required', 'email']]);

        try {
            MailConfigurator::applyFromSettings();
            Mail::raw('This is a test email from The Soul Train Gym & Spa dashboard.', function ($msg) use ($request) {
                $msg->to($request->input('test_email'))->subject('Soul Train Gym SMTP Test');
            });
            return back()->with('success', 'Test email dispatched successfully.');
        } catch (\Throwable $e) {
            return back()->with('error', 'SMTP test failed: ' . $e->getMessage());
        }
    }
}
