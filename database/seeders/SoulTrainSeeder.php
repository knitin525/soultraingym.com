<?php

namespace Database\Seeders;

use App\Models\MembershipPlan;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Support\WebsiteContentDefaults;
use Illuminate\Database\Seeder;

class SoulTrainSeeder extends Seeder
{
    public function run(): void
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

        $aboutHighlights = [
            [
                'label' => 'Open Rooftop Training',
                'value' => '12,000+ sq. ft. Rooftop',
                'description' => 'Experience fitness under the open sky on our spacious Sector 20 rooftop turf and conditioning floor.',
            ],
            [
                'label' => 'Modern Equipment & Studios',
                'value' => 'Strength, Dance & Combat',
                'description' => 'Well-maintained strength machines, free weights, cardio zone, group fitness studio and spa recovery.',
            ],
            [
                'label' => 'All Age Groups Welcome',
                'value' => 'Open 7 Days a Week',
                'description' => 'Supportive coaching for beginners, regular lifters, dance batches and 40+ group fitness sessions.',
            ],
        ];

        SiteSetting::setMany([
            // Branding & Appearance (original blue logo & buttons, deep navy headings, minimal red accent)
            'gym_name' => 'The Soul Train Gym & Spa',
            'tagline' => 'Train under the open sky in Panchkula',
            'logo_path' => '/media/soul-train-logo.png',
            'favicon_path' => '/media/soul-train-favicon.png',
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

        SiteSetting::setMany([
            // Hero
            'hero_brand_label' => 'The Soul Train Gym & Spa · Sector 20, Panchkula',
            'hero_headline' => 'Train under the open sky in Panchkula',
            'hero_subheadline' => 'Take your workout onto our 12,000+ sq. ft. rooftop. Lift weights, join a group session or try a dance or combat class. Open seven days a week.',
            'hero_primary_cta' => 'Find My Program',
            'hero_secondary_cta' => 'Explore Plans',
            'hero_image_path' => '/media/soultrain/rooftop-circuit.jpg',
            'hero_image_approved' => '1',

            // Goal Selector & Dedicated Pages
            'goals_heading' => 'What brings you to the gym?',
            'goals_intro' => 'Pick the goal that matches your week to see relevant Soul Train sessions and what to expect on your first visit.',
            'goals_data' => json_encode(WebsiteContentDefaults::goalPages()),

            // Nutrition Guide
            'nutrition_heading' => 'Everyday Nutrition Guide',
            'nutrition_intro' => 'Practical, general food ideas using familiar Indian kitchen staples, aligned with WHO India’s Healthy Diet guidance.',
            'nutrition_source_note' => 'General guidance adapted from World Health Organization (WHO) India Healthy Diet recommendations. For personal medical or clinical nutrition advice, please consult a qualified doctor or registered dietitian.',
            'nutrition_articles' => json_encode(WebsiteContentDefaults::nutritionArticles()),

            // About & Founder Message
            'about_heading' => 'A closer look at Soul Train',
            'about_body' => 'Our Panchkula gym brings strength training, cardio, dance and combat programs into one space. Train on the open rooftop, use the gym equipment or join a class that fits the way you like to move.',
            'about_image_path' => '/media/soultrain/rooftop-tire.jpg',
            'about_image_approved' => '1',
            'about_highlights' => json_encode($aboutHighlights),
            'founder_badge' => 'Founder Message',
            'founder_name' => 'Rakhi Sharma',
            'founder_title' => 'Athlete & Asia Masters Athletics Championships Medalist',
            'founder_message' => "The Soul Train Gym & Spa is a fitness destination where we build strength, confidence, and consistency.\n\nInspired by my journey as an athlete and a medalist at the Asia Masters Athletics Championships, we have created an encouraging environment where every individual can train, grow, and reach their goals.",
            'founder_image_path' => '/media/soultrain/founder-rakhi-portrait.jpg',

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
            'stories_heading' => 'Before & After Member Stories',
            'stories_intro' => 'Genuine member progress shared with recorded member consent and admin approval.',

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
            'contact_address' => 'SCO 1, 2, 3 & 4, near Agro Mall, Sector 20, Panchkula, Haryana 134117',
            'contact_email' => '',
            'contact_whatsapp' => '',
            'contact_timings' => 'Mon–Sat: 5:30 AM – 10:00 PM · Sun: 8:00 AM – 2:00 PM',
            'google_maps_embed_url' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431.6404527225977!2d76.85465687557799!3d30.672251574613597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f951a9accf3bf%3A0x2605fbd2f259512c!2sThe%20Soul%20Train%20Gym%20%26%20Spa!5e0!3m2!1sen!2sin!4v1774040653656!5m2!1sen!2sin',
            'google_maps_directions_url' => 'https://www.google.com/maps/place/The+Soul+Train+Gym+%26+Spa/@30.6722516,76.8572318,17z/data=!3m1!4b1!4m6!3m5!1s0x390f951a9accf3bf:0x2605fbd2f259512c!8m2!3d30.6722516!4d76.8572318!16s%2Fg%2F11t6n80jmf',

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
                'image_path' => '/media/soultrain/kettlebell-turf.jpg',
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
                'image_path' => '/media/soultrain/group-studio.jpg',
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
                'image_path' => '/media/soultrain/group-dance-happyhour.jpg',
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
                'image_path' => '/media/soultrain/combat-mma.jpg',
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
                'image_path' => '/media/soultrain/founder-group-class.jpg',
                'is_published' => true,
                'sort_order' => 5,
            ],
        ];

        foreach ($programs as $program) {
            Program::query()->updateOrCreate(['slug' => $program['slug']], $program);
        }
    }
}
