<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MembershipPlan;
use App\Support\Money;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PlanController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Plans', [
            'plans' => MembershipPlan::query()->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'duration_months' => ['required', 'integer', 'min:1', 'max:60'],
            'duration_label' => ['required', 'string', 'max:60'],
            'price_rupees' => ['required', 'numeric', 'min:0'],
            'description' => ['nullable', 'string', 'max:500'],
            'inclusions' => ['nullable', 'array'],
            'inclusions.*' => ['string', 'max:200'],
            'support_note' => ['nullable', 'string', 'max:255'],
            'is_popular' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $slug = Str::slug($validated['name']);
        if (MembershipPlan::query()->where('slug', $slug)->exists()) {
            $slug .= '-' . time();
        }

        MembershipPlan::query()->create([
            'name' => $validated['name'],
            'slug' => $slug,
            'duration_months' => $validated['duration_months'],
            'duration_label' => $validated['duration_label'],
            'price_paise' => Money::rupeesToPaise($validated['price_rupees']),
            'description' => $validated['description'] ?? null,
            'inclusions' => array_values(array_filter($validated['inclusions'] ?? [])),
            'support_note' => $validated['support_note'] ?? null,
            'is_popular' => (bool) ($validated['is_popular'] ?? false),
            'is_active' => (bool) ($validated['is_active'] ?? true),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ]);

        return back()->with('success', 'Membership plan created.');
    }

    public function update(Request $request, MembershipPlan $plan): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'duration_months' => ['required', 'integer', 'min:1', 'max:60'],
            'duration_label' => ['required', 'string', 'max:60'],
            'price_rupees' => ['required', 'numeric', 'min:0'],
            'description' => ['nullable', 'string', 'max:500'],
            'inclusions' => ['nullable', 'array'],
            'inclusions.*' => ['string', 'max:200'],
            'support_note' => ['nullable', 'string', 'max:255'],
            'is_popular' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $plan->update([
            'name' => $validated['name'],
            'duration_months' => $validated['duration_months'],
            'duration_label' => $validated['duration_label'],
            'price_paise' => Money::rupeesToPaise($validated['price_rupees']),
            'description' => $validated['description'] ?? null,
            'inclusions' => array_values(array_filter($validated['inclusions'] ?? [])),
            'support_note' => $validated['support_note'] ?? null,
            'is_popular' => (bool) ($validated['is_popular'] ?? false),
            'is_active' => (bool) ($validated['is_active'] ?? true),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ]);

        return back()->with('success', "Plan \"{$plan->name}\" updated. Existing member agreements remain unchanged.");
    }

    public function destroy(MembershipPlan $plan): RedirectResponse
    {
        $plan->delete();
        return back()->with('success', 'Membership plan deleted.');
    }
}
