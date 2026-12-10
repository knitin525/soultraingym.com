<?php

use App\Http\Controllers\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Admin\ContentController as AdminContentController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\EnquiryController as AdminEnquiryController;
use App\Http\Controllers\Admin\MemberController as AdminMemberController;
use App\Http\Controllers\Admin\PaymentController as AdminPaymentController;
use App\Http\Controllers\Admin\PlanController as AdminPlanController;
use App\Http\Controllers\Admin\SettingsController as AdminSettingsController;
use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\Member\AuthController as MemberAuthController;
use App\Http\Controllers\Member\PortalController as MemberPortalController;
use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

// Public Website & SEO
Route::get('/', [PublicController::class, 'home'])->name('home');
Route::get('/about', [PublicController::class, 'about'])->name('public.about');
Route::get('/facilities', [PublicController::class, 'facilities'])->name('public.facilities');
Route::get('/plans', [PublicController::class, 'plans'])->name('public.plans');
Route::get('/trainers', [PublicController::class, 'trainers'])->name('public.trainers');
Route::get('/gallery', [PublicController::class, 'gallery'])->name('public.gallery');
Route::get('/contact', [PublicController::class, 'contact'])->name('public.contact');
Route::get('/enquire', [PublicController::class, 'enquire'])->name('public.enquire');
Route::get('/goals/{slug}', [PublicController::class, 'goal'])->name('public.goal');
Route::get('/nutrition-guide', [PublicController::class, 'nutritionGuide'])->name('public.nutrition');
Route::get('/before-after', [PublicController::class, 'beforeAfter'])->name('public.before_after');

Route::get('/sitemap.xml', [PublicController::class, 'sitemap'])->name('sitemap');
Route::get('/robots.txt', [PublicController::class, 'robots'])->name('robots');

Route::post('/enquiries', [EnquiryController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('enquiries.store');

// Member Portal Auth & Routes
Route::prefix('member')->name('member.')->group(function () {
    Route::get('/login', [MemberAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [MemberAuthController::class, 'login'])->middleware('throttle:5,1')->name('login.submit');
    Route::get('/forgot-password', [MemberAuthController::class, 'showForgotPassword'])->name('password.request');
    Route::post('/forgot-password', [MemberAuthController::class, 'sendResetLink'])->middleware('throttle:5,1')->name('password.email');

    Route::middleware('member')->group(function () {
        Route::post('/logout', [MemberAuthController::class, 'logout'])->name('logout');
        Route::get('/', [MemberPortalController::class, 'index'])->name('dashboard');
        Route::get('/receipts/{payment}', [MemberPortalController::class, 'receipt'])->name('receipts.show');
    });
});

// Admin Auth & Routes
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/setup', [AdminAuthController::class, 'showSetup'])->name('setup');
    Route::post('/setup', [AdminAuthController::class, 'storeSetup'])->middleware('throttle:5,1')->name('setup.submit');

    Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'login'])->middleware('throttle:5,1')->name('login.submit');
    Route::get('/forgot-password', [AdminAuthController::class, 'showForgotPassword'])->name('password.request');
    Route::post('/forgot-password', [AdminAuthController::class, 'sendResetLink'])->middleware('throttle:5,1')->name('password.email');
    Route::get('/reset-password/{token}', [AdminAuthController::class, 'showResetPassword'])->name('password.reset');
    Route::post('/reset-password', [AdminAuthController::class, 'resetPassword'])->name('password.update');

    Route::middleware('admin')->group(function () {
        Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');
        Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');

        // Enquiries
        Route::get('/enquiries', [AdminEnquiryController::class, 'index'])->name('enquiries.index');
        Route::patch('/enquiries/{enquiry}', [AdminEnquiryController::class, 'update'])->name('enquiries.update');
        Route::post('/enquiries/{enquiry}/convert', [AdminEnquiryController::class, 'convert'])->name('enquiries.convert');

        // Members & Memberships
        Route::get('/members', [AdminMemberController::class, 'index'])->name('members.index');
        Route::post('/members', [AdminMemberController::class, 'store'])->name('members.store');
        Route::get('/members/{member}', [AdminMemberController::class, 'show'])->name('members.show');
        Route::patch('/members/{member}', [AdminMemberController::class, 'update'])->name('members.update');
        Route::post('/members/{member}/renew', [AdminMemberController::class, 'renew'])->name('members.renew');
        Route::post('/members/{member}/portal-access', [AdminMemberController::class, 'portalAccess'])->name('members.portal-access');
        Route::post('/members/{member}/attendance', [AdminMemberController::class, 'recordAttendance'])->name('members.attendance');

        // Fees, Payments, Receipts & WhatsApp
        Route::get('/payments', [AdminPaymentController::class, 'index'])->name('payments.index');
        Route::post('/payments', [AdminPaymentController::class, 'store'])->name('payments.store');
        Route::get('/receipts/{payment}', [AdminPaymentController::class, 'receipt'])->name('receipts.show');
        Route::get('/whatsapp', [AdminPaymentController::class, 'whatsapp'])->name('whatsapp.index');

        // Membership Plans
        Route::get('/plans', [AdminPlanController::class, 'index'])->name('plans.index');
        Route::post('/plans', [AdminPlanController::class, 'store'])->name('plans.store');
        Route::put('/plans/{plan}', [AdminPlanController::class, 'update'])->name('plans.update');
        Route::delete('/plans/{plan}', [AdminPlanController::class, 'destroy'])->name('plans.destroy');

        // Website Content
        Route::get('/content', [AdminContentController::class, 'index'])->name('content.index');
        Route::post('/content/copy', [AdminContentController::class, 'updateCopy'])->name('content.copy');
        Route::post('/content/goals', [AdminContentController::class, 'updateGoals'])->name('content.goals.update');
        Route::post('/content/nutrition', [AdminContentController::class, 'updateNutrition'])->name('content.nutrition.update');
        Route::post('/content/programs', [AdminContentController::class, 'storeProgram'])->name('content.programs.store');
        Route::post('/content/programs/{program}', [AdminContentController::class, 'updateProgram'])->name('content.programs.post_update');
        Route::put('/content/programs/{program}', [AdminContentController::class, 'updateProgram'])->name('content.programs.update');
        Route::delete('/content/programs/{program}', [AdminContentController::class, 'destroyProgram'])->name('content.programs.destroy');
        Route::post('/content/trainers', [AdminContentController::class, 'storeTrainer'])->name('content.trainers.store');
        Route::post('/content/trainers/{trainer}', [AdminContentController::class, 'updateTrainer'])->name('content.trainers.update');
        Route::delete('/content/trainers/{trainer}', [AdminContentController::class, 'destroyTrainer'])->name('content.trainers.destroy');
        Route::post('/content/gallery', [AdminContentController::class, 'storeGallery'])->name('content.gallery.store');
        Route::post('/content/gallery/{galleryItem}', [AdminContentController::class, 'updateGallery'])->name('content.gallery.update');
        Route::delete('/content/gallery/{galleryItem}', [AdminContentController::class, 'destroyGallery'])->name('content.gallery.destroy');
        Route::post('/content/stories', [AdminContentController::class, 'storeStory'])->name('content.stories.store');
        Route::post('/content/stories/{story}', [AdminContentController::class, 'updateStory'])->name('content.stories.post_update');
        Route::put('/content/stories/{story}', [AdminContentController::class, 'updateStory'])->name('content.stories.update');
        Route::delete('/content/stories/{story}', [AdminContentController::class, 'destroyStory'])->name('content.stories.destroy');

        // Appearance, SEO, Mail
        Route::get('/appearance', [AdminSettingsController::class, 'appearance'])->name('appearance.index');
        Route::post('/appearance', [AdminSettingsController::class, 'updateAppearance'])->name('appearance.update');
        Route::post('/appearance/restore', [AdminSettingsController::class, 'restoreAppearance'])->name('appearance.restore');
        Route::get('/seo', [AdminSettingsController::class, 'seo'])->name('seo.index');
        Route::post('/seo', [AdminSettingsController::class, 'updateSeo'])->name('seo.update');
        Route::get('/mail', [AdminSettingsController::class, 'mail'])->name('mail.index');
        Route::post('/mail', [AdminSettingsController::class, 'updateMail'])->name('mail.update');
        Route::post('/mail/test', [AdminSettingsController::class, 'testMail'])->name('mail.test');
    });
});
