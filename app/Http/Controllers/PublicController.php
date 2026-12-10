<?php

namespace App\Http\Controllers;

use App\Models\GalleryItem;
use App\Models\MembershipPlan;
use App\Models\MemberStory;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\Trainer;
use App\Support\WebsiteContentDefaults;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PublicController extends Controller
{
    private function sharedPublicData(Request $request): array
    {
        $settings = SiteSetting::allAsMap();

        $plans = MembershipPlan::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $programs = Program::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $trainers = Trainer::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $galleryItems = GalleryItem::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $stories = MemberStory::query()
            ->publiclyVisible()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $goalPages = WebsiteContentDefaults::mergeGoalPages($settings['goals_data'] ?? null);
        $nutritionArticles = WebsiteContentDefaults::mergeNutritionArticles($settings['nutrition_articles'] ?? null);

        $rawSections = json_decode($settings['homepage_sections'] ?? '[]', true);
        if (!is_array($rawSections) || empty($rawSections)) {
            $rawSections = [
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
        }

        usort($rawSections, fn ($a, $b) => ($a['order'] ?? 0) <=> ($b['order'] ?? 0));

        $contentCounts = [
            'programs' => $programs->count(),
            'memberships' => $plans->count(),
            'trainers' => $trainers->count(),
            'gallery' => $galleryItems->count() + (!empty($settings['instagram_url']) ? 1 : 0),
            'stories' => $stories->count(),
        ];

        $visibleSections = [];
        foreach ($rawSections as $sec) {
            $key = $sec['key'] ?? '';
            $enabled = (bool) ($sec['enabled'] ?? true);
            if ($enabled && array_key_exists($key, $contentCounts) && $contentCounts[$key] === 0) {
                $enabled = false;
            }
            if ($enabled) {
                $visibleSections[] = $sec;
            }
        }

        $navItems = [
            ['key' => 'about', 'label' => 'About', 'href' => '/about'],
            ['key' => 'programs', 'label' => 'Facilities', 'href' => '/facilities'],
            ['key' => 'memberships', 'label' => 'Plans', 'href' => '/plans'],
            ['key' => 'nutrition', 'label' => 'Nutrition Guide', 'href' => '/nutrition-guide'],
            ['key' => 'before_after', 'label' => 'Before & After', 'href' => '/before-after'],
            ['key' => 'gallery', 'label' => 'Gallery', 'href' => '/gallery'],
            ['key' => 'contact', 'label' => 'Contact', 'href' => '/contact'],
        ];

        $aboutHighlights = json_decode($settings['about_highlights'] ?? '[]', true);
        if (!is_array($aboutHighlights)) {
            $aboutHighlights = [];
        }

        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'ExerciseGym',
            'name' => $settings['gym_name'] ?? 'The Soul Train Gym & Spa',
            'description' => $settings['seo_description'] ?? '',
            'url' => url('/'),
            'telephone' => $settings['contact_phone'] ?? '+91 97799 72899',
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => $settings['contact_address'] ?: ($settings['contact_location'] ?? 'Sector 20, Panchkula'),
                'addressLocality' => 'Panchkula',
                'addressRegion' => 'Haryana',
                'addressCountry' => 'IN',
            ],
            'sameAs' => array_values(array_filter([$settings['instagram_url'] ?? null])),
        ];

        return [
            'content' => $settings,
            'aboutHighlights' => $aboutHighlights,
            'goalPages' => $goalPages,
            'nutritionArticles' => $nutritionArticles,
            'plans' => $plans,
            'programs' => $programs,
            'trainers' => $trainers,
            'galleryItems' => $galleryItems,
            'stories' => $stories,
            'visibleSections' => $visibleSections,
            'navItems' => $navItems,
            'seo' => [
                'title' => $settings['seo_title'] ?? 'The Soul Train Gym & Spa | Sector 20, Panchkula',
                'description' => $settings['seo_description'] ?? '',
                'keywords' => $settings['seo_keywords'] ?? '',
                'canonical' => url($request->getPathInfo() === '/' ? '/' : $request->getPathInfo()),
                'schema' => $schema,
            ],
        ];
    }

    public function home(Request $request): InertiaResponse
    {
        return Inertia::render('Public/Home', $this->sharedPublicData($request));
    }

    public function about(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'About — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');
        return Inertia::render('Public/About', $data);
    }

    public function facilities(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'Facilities & Programs — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');
        return Inertia::render('Public/Facilities', $data);
    }

    public function plans(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'Membership Plans — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');
        return Inertia::render('Public/Plans', $data);
    }

    public function trainers(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'Trainers — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');
        return Inertia::render('Public/Trainers', $data);
    }

    public function gallery(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'Gallery — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');
        return Inertia::render('Public/Gallery', $data);
    }

    public function contact(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'Contact & Visit — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');
        return Inertia::render('Public/Contact', $data);
    }

    public function enquire(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'Membership & Trial Enquiry — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');
        $data['selectedPlanId'] = $request->query('plan') ? (string) $request->query('plan') : '';
        $type = $request->query('type', 'membership');
        $data['initialType'] = in_array($type, ['membership', 'trial', 'general'], true) ? $type : 'membership';

        $goalParam = trim((string) $request->query('goal', ''));
        $matchedGoal = collect($data['goalPages'])->first(function ($g) use ($goalParam) {
            return $g['slug'] === $goalParam || strcasecmp($g['title'], $goalParam) === 0;
        });
        $data['selectedGoal'] = $matchedGoal ? $matchedGoal['title'] : $goalParam;

        return Inertia::render('Public/Enquire', $data);
    }

    public function goal(Request $request, string $slug): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $goal = collect($data['goalPages'])->firstWhere('slug', $slug);
        abort_if(!$goal, 404);

        $data['goal'] = $goal;
        $data['otherGoals'] = collect($data['goalPages'])->where('slug', '!=', $slug)->values()->all();
        $data['seo']['title'] = $goal['title'] . ' — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');

        return Inertia::render('Public/Goal', $data);
    }

    public function nutritionGuide(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = ($data['content']['nutrition_heading'] ?? 'Nutrition Guide') . ' — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');

        return Inertia::render('Public/NutritionGuide', $data);
    }

    public function beforeAfter(Request $request): InertiaResponse
    {
        $data = $this->sharedPublicData($request);
        $data['seo']['title'] = 'Before & After Member Stories — ' . ($data['content']['gym_name'] ?? 'The Soul Train Gym & Spa');

        return Inertia::render('Public/BeforeAfter', $data);
    }

    public function sitemap(): Response
    {
        $urls = [
            url('/'),
            url('/about'),
            url('/facilities'),
            url('/plans'),
            url('/trainers'),
            url('/gallery'),
            url('/nutrition-guide'),
            url('/before-after'),
            url('/goals/manage-my-weight'),
            url('/goals/build-strength'),
            url('/goals/improve-stamina'),
            url('/goals/try-group-classes'),
            url('/contact'),
            url('/enquire'),
        ];

        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        foreach ($urls as $u) {
            $xml .= '  <url><loc>' . htmlspecialchars($u, ENT_XML1) . '</loc><changefreq>weekly</changefreq></url>' . "\n";
        }
        $xml .= '</urlset>';

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public function robots(): Response
    {
        $lines = [
            'User-agent: *',
            'Disallow: /admin',
            'Disallow: /admin/',
            'Disallow: /member',
            'Disallow: /member/',
            'Allow: /',
            'Sitemap: ' . url('/sitemap.xml'),
        ];

        return response(implode("\n", $lines), 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
    }
}
