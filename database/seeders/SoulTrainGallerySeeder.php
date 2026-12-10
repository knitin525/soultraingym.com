<?php

namespace Database\Seeders;

use App\Models\GalleryItem;
use Illuminate\Database\Seeder;

class SoulTrainGallerySeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'title' => 'Open-Sky Rooftop Circuit Training',
                'caption' => 'Open-sky rooftop agility & circuit sessions under blue Panchkula skies.',
                'alt_text' => 'Members training on The Soul Train Gym & Spa open-sky rooftop turf in Sector 20 Panchkula',
                'media_type' => 'image',
                'image_path' => '/media/soultrain/rooftop-circuit.jpg',
                'instagram_url' => 'https://www.instagram.com/thesoultraingym/reel/DXWsE0ZEabl/',
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Rooftop Turf & Tire Conditioning',
                'caption' => 'Group conditioning with tractor tire drills on our 12,000+ sq. ft. rooftop.',
                'alt_text' => 'Rooftop tractor tire conditioning session at The Soul Train Gym & Spa',
                'media_type' => 'image',
                'image_path' => '/media/soultrain/rooftop-tire.jpg',
                'instagram_url' => 'https://www.instagram.com/thesoultraingym/reel/DYM9lwfvbwR/',
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Evening Rooftop Training Under Lights',
                'caption' => 'Evening conditioning and shadow-boxing batches on the lit rooftop floor.',
                'alt_text' => 'Evening rooftop training under floodlights at Soul Train Gym Sector 20 Panchkula',
                'media_type' => 'image',
                'image_path' => '/media/soultrain/rooftop-evening.jpg',
                'instagram_url' => 'https://www.instagram.com/thesoultraingym/reel/DUkhEfPEeDa/',
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Main Gym Floor & Kettlebell Turf',
                'caption' => 'Strength equipment, cable stations and functional green turf inside the main floor.',
                'alt_text' => 'Main gym floor with Viva Fitness strength machines and kettlebell turf at Soul Train',
                'media_type' => 'image',
                'image_path' => '/media/soultrain/kettlebell-turf.jpg',
                'instagram_url' => 'https://www.instagram.com/thesoultraingym/reel/DUVfHuTknRb/',
                'is_published' => true,
                'sort_order' => 4,
            ],
            [
                'title' => 'MMA & Kickboxing Batch',
                'caption' => 'Coach-led MMA and kickboxing conditioning in the studio.',
                'alt_text' => 'Morning MMA and kickboxing class at The Soul Train Gym & Spa',
                'media_type' => 'image',
                'image_path' => '/media/soultrain/combat-mma.jpg',
                'instagram_url' => 'https://www.instagram.com/thesoultraingym/reel/DV-vMfJkc4d/',
                'is_published' => true,
                'sort_order' => 5,
            ],
            [
                'title' => 'Founder-Led Group Sessions',
                'caption' => 'Dance, Zumba and energetic group batches led with founder Rakhi Sharma.',
                'alt_text' => 'Founder Rakhi Sharma leading a group fitness and dance session at Soul Train',
                'media_type' => 'image',
                'image_path' => '/media/soultrain/founder-group-class.jpg',
                'instagram_url' => 'https://www.instagram.com/thesoultraingym/reel/DUnZbkXEvNk/',
                'is_published' => true,
                'sort_order' => 6,
            ],
        ];

        foreach ($items as $item) {
            GalleryItem::query()->updateOrCreate(
                ['instagram_url' => $item['instagram_url']],
                $item
            );
        }
    }
}
