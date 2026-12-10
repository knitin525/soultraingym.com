<?php

namespace Database\Seeders;

use App\Models\MembershipPlan;
use App\Models\Program;
use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SoulTrainSeeder extends Seeder
{
    public function run(): void
    {
        $defaultSections = [
            ['key' => 'hero', 'label' => 'Hero', 'enabled' => true, 'order' => 1],
            ['key' => 'about', 'label' => 'About', 'enabled' => true, 'order' => 2],
            ['key' => 'programs', 'label' => 'Facilities & Programs', 'enabled' => true, 'order' => 3],
            ['key' => 'memberships', 'label' => 'Memberships', 'enabled' => true, 'order' => 4],
            ['key' => 'trainers', 'label' => 'Trainers', 'enabled' => true, 'order' => 5],
            ['key' => 'gallery', 'label' => 'Gallery & Instagram', 'enabled' => true, 'order' => 6],
            ['key' => 'stories', 'label' => 'Member Stories', 'enabled' => true, 'order' => 7],
            ['key' => 'contact', 'label' => 'Visit & Contact', 'enabled' => true, 'order' => 8],
        ];

        $aboutHighlights = [
            ['label' => 'Facility Size', 'value' => '12,000+ sq. ft. Rooftop'],
            ['label' => 'Schedule', 'value' => 'Open 7 Days a Week'],
        ];

        SiteSetting::setMany([
            // Branding & Appearance (matching public design reference)
            'gym_name' => 'The Soul Train Gym & Spa',
            'tagline' => 'Rooftop training in Sector 20, Panchkula',
            'logo_path' => '/media/soul-train-logo.png',
            'favicon_path' => '/media/soul-train-favicon.png',
            'primary_color' => '#dc2626',
            'secondary_color' => '#0f172a',
            'accent_color' => '#f59e0b',
            'bg_color' => '#f8fafc',
            'heading_color' => '#0f172a',
            'text_color' => '#334155',
            'button_radius' => '10px',
            'font_heading' => 'Montserrat',
            'font_body' => 'Inter',
            'theme_mode' => 'light',
            'homepage_sections' => json_encode($defaultSections),
        ], 'appearance');

        SiteSetting::setMany([
            // Hero
            'hero_brand_label' => 'The Soul Train Gym & Spa',
            'hero_headline' => 'Rooftop training in Sector 20, Panchkula',
            'hero_subheadline' => 'Take your workout onto our 12,000+ sq. ft. rooftop. Lift weights, join a group session or try a dance or combat class. The gym is open seven days a week.',
            'hero_primary_cta' => 'Enquire About Membership',
            'hero_secondary_cta' => 'Explore Plans',
            'hero_image_path' => '/media/hero-gym.jpg',

            // About
            'about_heading' => 'A closer look at Soul Train',
            'about_body' => 'Our Panchkula gym brings strength training, cardio, dance and combat programs into one space. Train on the open rooftop, use the gym equipment or join a class that fits the way you like to move.',
            'about_image_path' => '/media/about-gym.jpg',
            'about_highlights' => json_encode($aboutHighlights),

            // Facilities & Programs
            'programs_heading' => 'Find your way to train',
            'programs_intro' => 'Strength, cardio, group fitness, dance, combat and nutrition under one roof in Sector 20, Panchkula.',

            // Memberships
            'memberships_heading' => 'Choose your membership',
            'memberships_intro' => 'Compare the membership periods below. Select a plan to ask the Panchkula team about joining.',
            'membership_notice' => 'Membership is non-transferable and non-refundable. Please visit our facility or call to discuss your fitness goals before joining.',

            // Trainers & Stories
            'trainers_heading' => 'Meet our trainers',
            'trainers_intro' => 'Certified coaches supporting strength, group classes, dance and combat training.',
            'stories_heading' => 'Member stories',
            'stories_intro' => 'Experiences shared by members training at The Soul Train Gym & Spa.',

            // Gallery & Instagram
            'gallery_heading' => 'Inside Soul Train',
            'gallery_copy' => 'See the rooftop, training spaces and sessions at The Soul Train Gym & Spa.',
            'gallery_instagram_cta' => 'View @thesoultraingym on Instagram',
            'instagram_url' => 'https://www.instagram.com/thesoultraingym/',

            // Visit & Contact
            'contact_heading' => 'Visit the gym in Panchkula',
            'contact_copy' => 'Call the team or send an enquiry to discuss memberships, classes or a visit.',
            'contact_location' => 'Sector 20, Panchkula',
            'contact_phone' => '+91 97799 72899',
            'contact_availability' => 'Open seven days a week',
            'contact_address' => '',
            'contact_email' => '',
            'contact_whatsapp' => '',
            'contact_timings' => '',
            'google_maps_embed_url' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431.6404527225977!2d76.85465687557799!3d30.672251574613597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f951a9accf3bf%3A0x2605fbd2f259512c!2sThe%20Soul%20Train%20Gym%20%26%20Spa!5e0!3m2!1sen!2sin!4v1774040653656!5m2!1sen!2sin',
            'google_maps_directions_url' => 'https://www.google.com/maps/search/?api=1&query=The+Soul+Train+Gym+%26+Spa+Sector+20+Panchkula',

            // Footer
            'footer_about' => 'Rooftop training, strength & cardio, group fitness, dance, combat programs and spa wellness in Sector 20, Panchkula.',
            'footer_copyright' => 'The Soul Train Gym & Spa. All rights reserved.',
        ], 'content');

        SiteSetting::setMany([
            'seo_title' => 'The Soul Train Gym & Spa | Rooftop Gym in Sector 20, Panchkula',
            'seo_description' => 'Take your workout onto our 12,000+ sq. ft. rooftop in Sector 20, Panchkula. Strength & cardio, group fitness, dance, combat training and spa wellness, open 7 days a week.',
            'seo_keywords' => 'Soul Train Gym Panchkula, Sector 20 gym Panchkula, rooftop gym Panchkula, fitness classes Panchkula, dance combat training',
            'og_image_path' => '/media/soul-train-logo.png',
        ], 'seo');

        SiteSetting::setMany([
            'mail_mailer' => 'log',
            'mail_host' => '',
            'mail_port' => '587',
            'mail_username' => '',
            'mail_encryption' => 'tls',
            'mail_from_address' => 'noreply@soultraingym.com',
            'mail_from_name' => 'The Soul Train Gym & Spa',
            'enquiry_notify_email' => '',
        ], 'mail');

        $plans = [
            [
                'name' => 'Quarterly',
                'slug' => 'quarterly',
                'duration_months' => 3,
                'duration_label' => '3 months',
                'price_paise' => 750000,
                'description' => '3 months of full gym access, group classes and basic nutrition guidance.',
                'inclusions' => [
                    'Gym access throughout the week',
                    'Group classes included',
                    'Basic nutrition guidance',
                ],
                'support_note' => null,
                'is_popular' => false,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Half-yearly',
                'slug' => 'half-yearly',
                'duration_months' => 6,
                'duration_label' => '6 months',
                'price_paise' => 1200000,
                'description' => 'Our most popular 6-month plan with all group classes, personal nutrition plan and fitness assessment.',
                'inclusions' => [
                    'Gym access throughout the week',
                    'All group classes included',
                    'Personal nutrition plan',
                    'Fitness assessment',
                ],
                'support_note' => null,
                'is_popular' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Annual',
                'slug' => 'annual',
                'duration_months' => 12,
                'duration_label' => '12 months',
                'price_paise' => 1600000,
                'description' => '12 months of unlimited gym access, classes, personal nutrition plan and spa & wellness services.',
                'inclusions' => [
                    'Unlimited gym access',
                    'All classes and programs',
                    'Personal nutrition plan',
                    'Spa and wellness services',
                    '24/7 support',
                ],
                'support_note' => '24/7 support availability (separate from gym floor opening hours).',
                'is_popular' => false,
                'is_active' => true,
                'sort_order' => 3,
            ],
        ];

        foreach ($plans as $plan) {
            MembershipPlan::query()->updateOrCreate(['slug' => $plan['slug']], $plan);
        }

        $programs = [
            [
                'name' => 'Strength & cardio',
                'slug' => 'strength-and-cardio',
                'category' => 'fitness',
                'summary' => 'Build a routine around weight training, cardio and functional conditioning.',
                'schedule_note' => 'Open 7 days a week',
                'icon' => 'dumbbell',
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Group fitness',
                'slug' => 'group-fitness',
                'category' => 'fitness',
                'summary' => 'Explore yoga, aerobics, group workouts and fitness sessions for adults aged 40 and above.',
                'schedule_note' => 'Morning & evening batches',
                'icon' => 'users',
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Dance',
                'slug' => 'dance',
                'category' => 'fitness',
                'summary' => 'Join Zumba, Bhangra or Bollywood dance classes.',
                'schedule_note' => 'Morning & evening batches',
                'icon' => 'music',
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Combat training',
                'slug' => 'combat-training',
                'category' => 'combat',
                'summary' => 'Explore boxing, kickboxing, taekwondo, wushu, grappling, wrestling and self-defence.',
                'schedule_note' => 'Guided combat sessions',
                'icon' => 'shield',
                'is_published' => true,
                'sort_order' => 4,
            ],
            [
                'name' => 'Nutrition',
                'slug' => 'nutrition',
                'category' => 'wellness',
                'summary' => 'Ask the team about dietary guidance and the nutrition support included in your membership.',
                'schedule_note' => 'Included with memberships',
                'icon' => 'apple',
                'is_published' => true,
                'sort_order' => 5,
            ],
        ];

        foreach ($programs as $program) {
            Program::query()->updateOrCreate(['slug' => $program['slug']], $program);
        }
    }
}
