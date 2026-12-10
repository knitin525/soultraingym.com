<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use App\Models\MemberStory;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\Trainer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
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

            'about_heading' => ['required', 'string', 'max:160'],
            'about_body' => ['required', 'string', 'max:1200'],
            'about_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_about_image' => ['nullable', 'boolean'],
            'about_highlights' => ['nullable', 'array'],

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

        $pairs = collect($validated)->except(['hero_image', 'about_image', 'remove_hero_image', 'remove_about_image', 'about_highlights'])->toArray();

        if ($request->boolean('remove_hero_image')) {
            $pairs['hero_image_path'] = '';
        } elseif ($request->hasFile('hero_image')) {
            $path = $request->file('hero_image')->store('uploads/hero', 'public');
            $pairs['hero_image_path'] = '/storage/' . $path;
        }

        if ($request->boolean('remove_about_image')) {
            $pairs['about_image_path'] = '';
        } elseif ($request->hasFile('about_image')) {
            $path = $request->file('about_image')->store('uploads/hero', 'public');
            $pairs['about_image_path'] = '/storage/' . $path;
        }

        if (isset($validated['about_highlights'])) {
            $pairs['about_highlights'] = json_encode(array_values($validated['about_highlights']));
        }

        SiteSetting::setMany($pairs, 'content');

        return back()->with('success', 'Website content saved.');
    }

    public function storeProgram(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'category' => ['required', 'in:fitness,combat,wellness,facility'],
            'summary' => ['required', 'string', 'max:500'],
            'schedule_note' => ['nullable', 'string', 'max:180'],
            'icon' => ['nullable', 'string', 'max:60'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        Program::query()->create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']) . '-' . Str::random(4),
            'category' => $validated['category'],
            'summary' => $validated['summary'],
            'schedule_note' => $validated['schedule_note'] ?? null,
            'icon' => $validated['icon'] ?: 'dumbbell',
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
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $program->update($validated);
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
        $validated = $request->validate([
            'member_name' => ['required', 'string', 'max:120'],
            'since_label' => ['nullable', 'string', 'max:80'],
            'quote' => ['required', 'string', 'max:800'],
            'rating' => ['integer', 'min:1', 'max:5'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        MemberStory::query()->create($validated);
        return back()->with('success', 'Member story added.');
    }

    public function updateStory(Request $request, MemberStory $story): RedirectResponse
    {
        $validated = $request->validate([
            'member_name' => ['required', 'string', 'max:120'],
            'since_label' => ['nullable', 'string', 'max:80'],
            'quote' => ['required', 'string', 'max:800'],
            'rating' => ['integer', 'min:1', 'max:5'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $story->update($validated);
        return back()->with('success', 'Member story updated.');
    }

    public function destroyStory(MemberStory $story): RedirectResponse
    {
        $story->delete();
        return back()->with('success', 'Member story deleted.');
    }
}
