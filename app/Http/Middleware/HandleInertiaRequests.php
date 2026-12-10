<?php

namespace App\Http\Middleware;

use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();
        $settings = SiteSetting::allAsMap();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'phone' => $user->phone,
                    'role' => $user->role,
                ] : null,
            ],
            'site' => [
                'gym_name' => $settings['gym_name'] ?? 'The Soul Train Gym & Spa',
                'tagline' => $settings['tagline'] ?? 'Rooftop training in Sector 20, Panchkula',
                'logo_path' => $settings['logo_path'] ?? '/media/soul-train-logo.png',
                'favicon_path' => $settings['favicon_path'] ?? '/media/soul-train-favicon.png',
                'primary_color' => $settings['primary_color'] ?? '#dc2626',
                'secondary_color' => $settings['secondary_color'] ?? '#0f172a',
                'accent_color' => $settings['accent_color'] ?? '#f59e0b',
                'bg_color' => $settings['bg_color'] ?? '#f8fafc',
                'heading_color' => $settings['heading_color'] ?? '#0f172a',
                'text_color' => $settings['text_color'] ?? '#334155',
                'button_radius' => $settings['button_radius'] ?? '10px',
                'font_heading' => $settings['font_heading'] ?? 'Montserrat',
                'font_body' => $settings['font_body'] ?? 'Inter',
                'theme_mode' => $settings['theme_mode'] ?? 'light',
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'receipt_id' => fn () => $request->session()->get('receipt_id'),
            ],
        ];
    }
}
