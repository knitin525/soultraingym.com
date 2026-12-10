<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use App\Models\GalleryItem;
use App\Models\Member;
use App\Models\MembershipPlan;
use App\Models\Payment;
use App\Models\User;
use Database\Seeders\SoulTrainSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Tests\TestCase;

class SoulTrainWorkflowsTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(SoulTrainSeeder::class);
    }

    private function createAdmin(): User
    {
        return User::query()->create([
            'name' => 'Soul Train Admin',
            'email' => 'admin@soultrain.test',
            'role' => 'admin',
            'is_active' => true,
            'password' => Hash::make('StrongPass123!'),
        ]);
    }

    public function test_fresh_install_starts_with_zero_metrics_and_first_admin_setup_locks(): void
    {
        $this->get('/admin/setup')->assertOk();

        $this->post('/admin/setup', [
            'name' => 'Owner',
            'email' => 'owner@soultrain.test',
            'password' => 'OwnerPass123!',
            'password_confirmation' => 'OwnerPass123!',
        ])->assertRedirect('/admin');

        // Setup locks once an admin exists
        $this->get('/admin/setup')->assertRedirect('/admin/login');

        $this->get('/admin')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Admin/Dashboard')
                ->where('metrics.totalMembers', 0)
                ->where('metrics.newInquiriesCount', 0)
                ->where('metrics.feesCollectedPaise', 0)
                ->where('metrics.pendingFeesPaise', 0)
            );
    }

    public function test_scenario_1_to_5_full_end_to_end_workflows(): void
    {
        $admin = $this->createAdmin();
        $halfYearly = MembershipPlan::query()->where('slug', 'half-yearly')->firstOrFail();
        $this->assertEquals(1200000, $halfYearly->price_paise);

        // Scenario 1: Visitor selects ₹12,000 half-yearly plan and submits enquiry
        $this->post('/enquiries', [
            'enquiry_type' => 'membership',
            'name' => 'Aarav Sharma',
            'phone' => '9876543210',
            'email' => 'aarav@example.com',
            'membership_plan_id' => $halfYearly->id,
            'message' => 'Interested in rooftop morning workout.',
        ])->assertSessionHasNoErrors();

        $enquiry = Enquiry::query()->where('phone', '9876543210')->firstOrFail();
        $this->assertEquals($halfYearly->id, $enquiry->membership_plan_id);
        $this->assertEquals('new', $enquiry->status);

        // Free trial enquiry starts as trial_pending
        $this->post('/enquiries', [
            'enquiry_type' => 'trial',
            'name' => 'Simran Kaur',
            'phone' => '9876500000',
            'preferred_date' => '2026-12-15',
        ])->assertSessionHasNoErrors();
        $this->assertDatabaseHas('enquiries', [
            'phone' => '9876500000',
            'status' => 'trial_pending',
        ]);

        // Scenario 2: Staff converts enquiry once (retry reopens existing member) & records ₹5,000 payment
        $this->actingAs($admin);

        $convertResp = $this->post("/admin/enquiries/{$enquiry->id}/convert", [
            'membership_plan_id' => $halfYearly->id,
        ]);
        $member = Member::query()->where('phone', '9876543210')->firstOrFail();
        $convertResp->assertRedirect("/admin/members/{$member->id}");

        // Repeated click reopens existing member without creating a second member
        $this->post("/admin/enquiries/{$enquiry->id}/convert", [
            'membership_plan_id' => $halfYearly->id,
        ])->assertRedirect("/admin/members/{$member->id}");
        $this->assertEquals(1, Member::query()->where('phone', '9876543210')->count());

        $membership = $member->memberships()->firstOrFail();
        $this->assertEquals(1200000, $membership->agreed_fee_paise);

        $idempotencyKey = (string) Str::uuid();
        $payResp = $this->post('/admin/payments', [
            'membership_id' => $membership->id,
            'amount_rupees' => 5000,
            'payment_method' => 'upi',
            'payment_date' => '2026-12-10',
            'idempotency_key' => $idempotencyKey,
        ]);
        $payment = Payment::query()->firstOrFail();
        $payResp->assertRedirect("/admin/receipts/{$payment->id}");

        // Retry same payment submission -> idempotency prevents duplicate
        $this->post('/admin/payments', [
            'membership_id' => $membership->id,
            'amount_rupees' => 5000,
            'payment_method' => 'upi',
            'payment_date' => '2026-12-10',
            'idempotency_key' => $idempotencyKey,
        ])->assertRedirect("/admin/receipts/{$payment->id}");

        $membership->refresh();
        $this->assertEquals(1, Payment::query()->count());
        $this->assertEquals(500000, $membership->paid_paise);
        $this->assertEquals(700000, $membership->balance_paise);

        // Scenario 3: Member views own receipt; another member gets 403 Forbidden
        $this->post("/admin/members/{$member->id}/portal-access", [
            'email' => 'aarav@example.com',
            'password' => 'MemberPass123!',
        ])->assertSessionHasNoErrors();

        $memberUser = $member->fresh()->user;
        $otherUser = User::query()->create([
            'name' => 'Other Member',
            'email' => 'other@example.com',
            'role' => 'member',
            'is_active' => true,
            'password' => Hash::make('OtherPass123!'),
        ]);
        Member::query()->create([
            'user_id' => $otherUser->id,
            'member_code' => 'STG-0099',
            'full_name' => 'Other Member',
            'phone' => '9999988888',
            'status' => 'active',
            'joined_at' => '2026-12-10',
        ]);

        $this->actingAs($memberUser)
            ->get("/member/receipts/{$payment->id}")
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Shared/Receipt'));

        $this->actingAs($otherUser)
            ->get("/member/receipts/{$payment->id}")
            ->assertForbidden();

        // Scenario 4: Admin changes public plan price; existing member's agreed fee & receipt stay ₹12,000 / ₹7,000
        $this->actingAs($admin)->put("/admin/plans/{$halfYearly->id}", [
            'name' => $halfYearly->name,
            'duration_months' => $halfYearly->duration_months,
            'duration_label' => $halfYearly->duration_label,
            'price_rupees' => 13500,
            'description' => $halfYearly->description,
            'inclusions' => $halfYearly->inclusions,
            'is_popular' => true,
            'is_active' => true,
            'sort_order' => 2,
        ])->assertSessionHasNoErrors();

        $this->assertEquals(1350000, $halfYearly->fresh()->price_paise);
        $this->assertEquals(1200000, $membership->fresh()->agreed_fee_paise);
        $this->assertEquals(700000, $membership->fresh()->balance_paise);

        // Scenario 5: Admin unpublishes gallery item and reorders homepage sections
        $gallery = GalleryItem::query()->create([
            'title' => 'Rooftop Sunset',
            'caption' => 'Evening session',
            'media_type' => 'instagram',
            'instagram_url' => 'https://www.instagram.com/thesoultraingym/',
            'is_published' => true,
            'sort_order' => 1,
        ]);

        $this->actingAs($admin)->post("/admin/content/gallery/{$gallery->id}", [
            'title' => 'Rooftop Sunset',
            'media_type' => 'instagram',
            'instagram_url' => 'https://www.instagram.com/thesoultraingym/',
            'is_published' => false,
            'sort_order' => 1,
        ])->assertSessionHasNoErrors();

        $this->assertFalse($gallery->fresh()->is_published);

        $reordered = [
            ['key' => 'hero', 'label' => 'Hero', 'enabled' => true, 'order' => 1],
            ['key' => 'about', 'label' => 'About', 'enabled' => true, 'order' => 2],
            ['key' => 'memberships', 'label' => 'Memberships', 'enabled' => true, 'order' => 3],
            ['key' => 'programs', 'label' => 'Facilities & Programs', 'enabled' => true, 'order' => 4],
            ['key' => 'contact', 'label' => 'Visit & Contact', 'enabled' => true, 'order' => 5],
        ];

        $this->actingAs($admin)->post('/admin/appearance', [
            'gym_name' => 'The Soul Train Gym & Spa',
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
            'homepage_sections' => $reordered,
        ])->assertSessionHasNoErrors();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Public/Home')
                ->where('galleryItems', [])
                ->where('visibleSections.2.key', 'memberships')
                ->where('visibleSections.3.key', 'programs')
            );
    }

    public function test_seo_sitemap_and_robots_exclude_admin_and_member(): void
    {
        $this->get('/sitemap.xml')
            ->assertOk()
            ->assertHeader('Content-Type', 'application/xml; charset=UTF-8');

        $this->get('/robots.txt')
            ->assertOk()
            ->assertSee('Disallow: /admin')
            ->assertSee('Disallow: /member');
    }

    public function test_multipage_public_routes_and_plan_carryover(): void
    {
        $halfYearly = MembershipPlan::query()->where('slug', 'half-yearly')->firstOrFail();

        foreach (['/', '/about', '/facilities', '/plans', '/trainers', '/gallery', '/contact', '/enquire'] as $path) {
            $this->get($path)->assertOk();
        }

        $this->get("/enquire?plan={$halfYearly->id}")
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Public/Enquire')
                ->where('selectedPlanId', (string) $halfYearly->id)
            );
    }
}
