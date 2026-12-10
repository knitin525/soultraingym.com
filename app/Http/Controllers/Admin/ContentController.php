<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use App\Models\MemberStory;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\Trainer;
use App\Support\WebsiteContentDefaults;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ContentController extends Controller
{
    public function index(): Response
    {
        $settings = SiteSetting::allAsMap();

        return Inertia::render('Admin/Content', [
            'settings' => $settings,
            'aboutHighlights' => json_decode($settings['about_highlights'] ?? '[]', true) ?: [],
            'goalPages' => WebsiteContentDefaults::mergeGoalPages($settings['goals_data'] ?? null),
            'nutritionArticles' => WebsiteContentDefaults::mergeNutritionArticles($settings['nutrition_articles'] ?? null),
            'programs' => Program::query()->orderBy('sort_order')->orderBy('id')->get(),
            'trainers' => Trainer::query()->orderBy('sort_order')->orderBy('id')->get(),
            'galleryItems' => GalleryItem::query()->orderBy('sort_order')->orderBy('id')->get(),
            'stories' => MemberStory::query()->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function updateCopy(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'hero_brand_label' => ['required', 'string', 'max:120'],
            'hero_headline' => ['required', 'string', 'max:200'],
            'hero_subheadline' => ['required', 'string', 'max:500'],
            'hero_primary_cta' => ['required', 'string', 'max:80'],
            'hero_secondary_cta' => ['required', 'string', 'max:80'],
            'hero_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_hero_image' => ['nullable', 'boolean'],
            'hero_image_approved' => ['nullable', 'boolean'],

            'about_heading' => ['required', 'string', 'max:160'],
            'about_body' => ['required', 'string', 'max:1200'],
            'about_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_about_image' => ['nullable', 'boolean'],
            'about_image_approved' => ['nullable', 'boolean'],
            'about_highlights' => ['nullable', 'array'],
            'founder_badge' => ['nullable', 'string', 'max:80'],
            'founder_name' => ['nullable', 'string', 'max:120'],
            'founder_title' => ['nullable', 'string', 'max:200'],
            'founder_message' => ['nullable', 'string', 'max:1500'],
            'founder_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],

            'goals_heading' => ['nullable', 'string', 'max:160'],
            'goals_intro' => ['nullable', 'string', 'max:500'],

            'programs_heading' => ['required', 'string', 'max:160'],
            'programs_intro' => ['nullable', 'string', 'max:500'],
            'memberships_heading' => ['required', 'string', 'max:160'],
            'memberships_intro' => ['nullable', 'string', 'max:500'],
            'membership_notice' => ['nullable', 'string', 'max:500'],
            'trainers_heading' => ['nullable', 'string', 'max:160'],
            'trainers_intro' => ['nullable', 'string', 'max:500'],
            'gallery_heading' => ['required', 'string', 'max:160'],
            'gallery_copy' => ['nullable', 'string', 'max:500'],
            'gallery_instagram_cta' => ['nullable', 'string', 'max:120'],
            'instagram_url' => ['nullable', 'url', 'max:300'],
            'stories_heading' => ['nullable', 'string', 'max:160'],
            'stories_intro' => ['nullable', 'string', 'max:500'],

            'contact_heading' => ['required', 'string', 'max:160'],
            'contact_copy' => ['nullable', 'string', 'max:500'],
            'contact_location' => ['required', 'string', 'max:200'],
            'contact_phone' => ['required', 'string', 'max:40'],
            'contact_availability' => ['required', 'string', 'max:120'],
            'contact_address' => ['nullable', 'string', 'max:300'],
            'contact_email' => ['nullable', 'email', 'max:160'],
            'contact_whatsapp' => ['nullable', 'string', 'max:40'],
            'contact_timings' => ['nullable', 'string', 'max:255'],
            'google_maps_embed_url' => ['nullable', 'string', 'max:1000'],
            'google_maps_directions_url' => ['nullable', 'string', 'max:500'],
            'footer_about' => ['nullable', 'string', 'max:500'],
            'footer_copyright' => ['nullable', 'string', 'max:200'],
        ]);

        $pairs = collect($validated)->except([
            'hero_image',
            'about_image',
            'founder_image',
            'remove_hero_image',
            'remove_about_image',
            'hero_image_approved',
            'about_image_approved',
            'about_highlights',
        ])->toArray();

        $pairs['hero_image_approved'] = $request->boolean('hero_image_approved') ? '1' : '0';
        $pairs['about_image_approved'] = $request->boolean('about_image_approved') ? '1' : '0';

        if ($request->boolean('remove_hero_image')) {
            $pairs['hero_image_path'] = '';
            $pairs['hero_image_approved'] = '0';
        } elseif ($request->hasFile('hero_image')) {
            $path = $request->file('hero_image')->store('uploads/hero', 'public');
            $pairs['hero_image_path'] = '/storage/' . $path;
        }

        if ($request->boolean('remove_about_image')) {
            $pairs['about_image_path'] = '';
            $pairs['about_image_approved'] = '0';
        } elseif ($request->hasFile('about_image')) {
            $path = $request->file('about_image')->store('uploads/hero', 'public');
            $pairs['about_image_path'] = '/storage/' . $path;
        }

        if ($request->hasFile('founder_image')) {
            $path = $request->file('founder_image')->store('uploads/hero', 'public');
            $pairs['founder_image_path'] = '/storage/' . $path;
        }

        if (isset($validated['about_highlights'])) {
            $pairs['about_highlights'] = json_encode(array_values($validated['about_highlights']));
        }

        SiteSetting::setMany($pairs, 'content');

        return back()->with('success', 'Website content saved.');
    }

    public function updateGoals(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'goals_heading' => ['required', 'string', 'max:160'],
            'goals_intro' => ['nullable', 'string', 'max:500'],
            'goals' => ['required', 'array', 'min:1'],
            'goals.*.slug' => ['required', 'string', 'max:80'],
            'goals.*.title' => ['required', 'string', 'max:120'],
            'goals.*.short_label' => ['required', 'string', 'max:80'],
            'goals.*.card_summary' => ['required', 'string', 'max:280'],
            'goals.*.opening' => ['required', 'string', 'max:600'],
            'goals.*.activities' => ['nullable', 'array'],
            'goals.*.activities.*' => ['nullable', 'string', 'max:350'],
            'goals.*.expectations' => ['nullable', 'array'],
            'goals.*.expectations.*' => ['nullable', 'string', 'max:350'],
            'goals.*.questions' => ['nullable', 'array'],
            'goals.*.questions.*' => ['nullable', 'string', 'max:350'],
            'goals.*.cta_label' => ['required', 'string', 'max:80'],
            'goals.*.show_nutrition_link' => ['nullable', 'boolean'],
        ]);

        $cleanGoals = collect($validated['goals'])->map(function ($g) {
            return [
                'slug' => $g['slug'],
                'title' => trim($g['title']),
                'short_label' => trim($g['short_label']),
                'card_summary' => trim($g['card_summary']),
                'opening' => trim($g['opening']),
                'activities' => array_values(array_filter(array_map('trim', $g['activities'] ?? []))),
                'expectations' => array_values(array_filter(array_map('trim', $g['expectations'] ?? []))),
                'questions' => array_values(array_filter(array_map('trim', $g['questions'] ?? []))),
                'cta_label' => trim($g['cta_label']),
                'show_nutrition_link' => (bool) ($g['show_nutrition_link'] ?? false),
            ];
        })->values()->all();

        SiteSetting::setMany([
            'goals_heading' => $validated['goals_heading'],
            'goals_intro' => $validated['goals_intro'] ?? '',
            'goals_data' => json_encode($cleanGoals),
        ], 'content');

        return back()->with('success', 'Goal pages updated.');
    }

    public function updateNutrition(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'nutrition_heading' => ['required', 'string', 'max:160'],
            'nutrition_intro' => ['nullable', 'string', 'max:500'],
            'nutrition_source_note' => ['nullable', 'string', 'max:600'],
            'articles' => ['required', 'array', 'min:1'],
            'articles.*.slug' => ['required', 'string', 'max:100'],
            'articles.*.title' => ['required', 'string', 'max:180'],
            'articles.*.summary' => ['required', 'string', 'max:400'],
            'articles.*.paragraphs' => ['required', 'array', 'min:1'],
            'articles.*.paragraphs.*' => ['nullable', 'string', 'max:1200'],
        ]);

        $cleanArticles = collect($validated['articles'])->map(function ($a) {
            return [
                'slug' => $a['slug'],
                'title' => trim($a['title']),
                'summary' => trim($a['summary']),
                'paragraphs' => array_values(array_filter(array_map('trim', $a['paragraphs'] ?? []))),
            ];
        })->values()->all();

        SiteSetting::setMany([
            'nutrition_heading' => $validated['nutrition_heading'],
            'nutrition_intro' => $validated['nutrition_intro'] ?? '',
            'nutrition_source_note' => $validated['nutrition_source_note'] ?? '',
            'nutrition_articles' => json_encode($cleanArticles),
        ], 'content');

        return back()->with('success', 'Nutrition Guide updated.');
    }

    public function storeProgram(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'category' => ['required', 'in:fitness,combat,wellness,facility'],
            'summary' => ['required', 'string', 'max:500'],
            'schedule_note' => ['nullable', 'string', 'max:180'],
            'icon' => ['nullable', 'string', 'max:60'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $imagePath = $request->hasFile('image')
            ? '/storage/' . $request->file('image')->store('uploads/programs', 'public')
            : null;

        Program::query()->create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']) . '-' . Str::random(4),
            'category' => $validated['category'],
            'summary' => $validated['summary'],
            'schedule_note' => $validated['schedule_note'] ?? null,
            'icon' => $validated['icon'] ?: 'dumbbell',
            'image_path' => $imagePath,
            'is_published' => (bool) ($validated['is_published'] ?? true),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ]);

        return back()->with('success', 'Program added.');
    }

    public function updateProgram(Request $request, Program $program): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'category' => ['required', 'in:fitness,combat,wellness,facility'],
            'summary' => ['required', 'string', 'max:500'],
            'schedule_note' => ['nullable', 'string', 'max:180'],
            'icon' => ['nullable', 'string', 'max:60'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_image' => ['nullable', 'boolean'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $data = collect($validated)->except(['image', 'remove_image'])->toArray();
        if ($request->boolean('remove_image')) {
            $data['image_path'] = null;
        } elseif ($request->hasFile('image')) {
            $data['image_path'] = '/storage/' . $request->file('image')->store('uploads/programs', 'public');
        }

        $program->update($data);
        return back()->with('success', 'Program updated.');
    }

    public function destroyProgram(Program $program): RedirectResponse
    {
        $program->delete();
        return back()->with('success', 'Program deleted.');
    }

    public function storeTrainer(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'specialty' => ['required', 'string', 'max:160'],
            'bio' => ['nullable', 'string', 'max:800'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $photoPath = $request->hasFile('photo')
            ? '/storage/' . $request->file('photo')->store('uploads/trainers', 'public')
            : null;

        Trainer::query()->create([
            'name' => $validated['name'],
            'specialty' => $validated['specialty'],
            'bio' => $validated['bio'] ?? null,
            'photo_path' => $photoPath,
            'is_published' => (bool) ($validated['is_published'] ?? false),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ]);

        return back()->with('success', 'Trainer added.');
    }

    public function updateTrainer(Request $request, Trainer $trainer): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'specialty' => ['required', 'string', 'max:160'],
            'bio' => ['nullable', 'string', 'max:800'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $data = collect($validated)->except('photo')->toArray();
        if ($request->hasFile('photo')) {
            $data['photo_path'] = '/storage/' . $request->file('photo')->store('uploads/trainers', 'public');
        }

        $trainer->update($data);
        return back()->with('success', 'Trainer updated.');
    }

    public function destroyTrainer(Trainer $trainer): RedirectResponse
    {
        $trainer->delete();
        return back()->with('success', 'Trainer removed.');
    }

    public function storeGallery(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['nullable', 'string', 'max:160'],
            'caption' => ['nullable', 'string', 'max:255'],
            'alt_text' => ['nullable', 'string', 'max:255'],
            'media_type' => ['required', 'in:image,instagram'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'instagram_url' => ['nullable', 'url', 'max:500'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $imagePath = $request->hasFile('image')
            ? '/storage/' . $request->file('image')->store('uploads/gallery', 'public')
            : null;

        GalleryItem::query()->create([
            'title' => $validated['title'] ?? null,
            'caption' => $validated['caption'] ?? null,
            'alt_text' => $validated['alt_text'] ?? ($validated['title'] ?? 'The Soul Train Gym & Spa'),
            'media_type' => $validated['media_type'],
            'image_path' => $imagePath,
            'instagram_url' => $validated['instagram_url'] ?? null,
            'is_published' => (bool) ($validated['is_published'] ?? true),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ]);

        return back()->with('success', 'Gallery item added.');
    }

    public function updateGallery(Request $request, GalleryItem $galleryItem): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['nullable', 'string', 'max:160'],
            'caption' => ['nullable', 'string', 'max:255'],
            'alt_text' => ['nullable', 'string', 'max:255'],
            'media_type' => ['required', 'in:image,instagram'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'instagram_url' => ['nullable', 'url', 'max:500'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $data = collect($validated)->except('image')->toArray();
        if ($request->hasFile('image')) {
            $data['image_path'] = '/storage/' . $request->file('image')->store('uploads/gallery', 'public');
        }

        $galleryItem->update($data);
        return back()->with('success', 'Gallery item updated.');
    }

    public function destroyGallery(GalleryItem $galleryItem): RedirectResponse
    {
        $galleryItem->delete();
        return back()->with('success', 'Gallery item deleted.');
    }

    public function storeStory(Request $request): RedirectResponse
    {
        $data = $this->validateAndPrepareStory($request);
        MemberStory::query()->create($data);

        return back()->with('success', 'Member story saved.');
    }

    public function updateStory(Request $request, MemberStory $story): RedirectResponse
    {
        $data = $this->validateAndPrepareStory($request, $story);
        $story->update($data);

        return back()->with('success', 'Member story updated.');
    }

    public function destroyStory(MemberStory $story): RedirectResponse
    {
        $story->delete();
        return back()->with('success', 'Member story deleted.');
    }

    private function validateAndPrepareStory(Request $request, ?MemberStory $existing = null): array
    {
        $validated = $request->validate([
            'member_name' => ['required', 'string', 'max:120'],
            'since_label' => ['nullable', 'string', 'max:80'],
            'before_date' => ['nullable', 'date'],
            'after_date' => ['nullable', 'date', 'after_or_equal:before_date'],
            'milestone' => ['nullable', 'string', 'max:160'],
            'quote' => ['required', 'string', 'max:800'],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'before_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'after_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_before_image' => ['nullable', 'boolean'],
            'remove_after_image' => ['nullable', 'boolean'],
            'consent_recorded' => ['nullable', 'boolean'],
            'consent_note' => ['nullable', 'string', 'max:255'],
            'is_approved' => ['nullable', 'boolean'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $consentRecorded = $request->boolean('consent_recorded');
        $isApproved = $request->boolean('is_approved');
        $isPublished = $request->boolean('is_published');

        if ($isPublished && (!$consentRecorded || !$isApproved)) {
            throw ValidationException::withMessages([
                'is_published' => 'Recorded member consent and admin approval are both required before publishing a story.',
            ]);
        }

        $data = [
            'member_name' => $validated['member_name'],
            'since_label' => $validated['since_label'] ?? null,
            'before_date' => $validated['before_date'] ?? null,
            'after_date' => $validated['after_date'] ?? null,
            'milestone' => $validated['milestone'] ?? null,
            'quote' => $validated['quote'],
            'rating' => (int) ($validated['rating'] ?? ($existing?->rating ?? 5)),
            'consent_recorded' => $consentRecorded,
            'consent_note' => $validated['consent_note'] ?? null,
            'is_approved' => $isApproved,
            'is_published' => $isPublished,
            'sort_order' => (int) ($validated['sort_order'] ?? ($existing?->sort_order ?? 0)),
        ];

        if ($request->boolean('remove_before_image')) {
            $data['before_image_path'] = null;
        } elseif ($request->hasFile('before_image')) {
            $data['before_image_path'] = '/storage/' . $request->file('before_image')->store('uploads/stories', 'public');
        }

        if ($request->boolean('remove_after_image')) {
            $data['after_image_path'] = null;
        } elseif ($request->hasFile('after_image')) {
            $data['after_image_path'] = '/storage/' . $request->file('after_image')->store('uploads/stories', 'public');
        }

        return $data;
    }
}
