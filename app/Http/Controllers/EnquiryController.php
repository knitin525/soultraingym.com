<?php

namespace App\Http\Controllers;

use App\Models\Enquiry;
use App\Models\SiteSetting;
use App\Support\MailConfigurator;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class EnquiryController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'enquiry_type' => ['required', 'in:membership,trial,general'],
            'name' => ['required', 'string', 'min:2', 'max:150'],
            'phone' => ['required', 'string', 'min:8', 'max:25'],
            'email' => ['nullable', 'email', 'max:160'],
            'membership_plan_id' => ['nullable', 'integer', 'exists:membership_plans,id'],
            'program_interest' => ['nullable', 'string', 'max:120'],
            'goal' => ['nullable', 'string', 'max:120'],
            'preferred_date' => ['nullable', 'date'],
            'message' => ['nullable', 'string', 'max:1500'],
        ], [
            'name.required' => 'Please enter your full name.',
            'phone.required' => 'Please enter a valid phone number so our Panchkula team can reach you.',
            'membership_plan_id.exists' => 'Selected membership plan is no longer available.',
        ]);

        $status = $validated['enquiry_type'] === 'trial' ? 'trial_pending' : 'new';

        $enquiry = Enquiry::query()->create([
            'enquiry_type' => $validated['enquiry_type'],
            'name' => $validated['name'],
            'phone' => $validated['phone'],
            'email' => $validated['email'] ?? null,
            'membership_plan_id' => $validated['membership_plan_id'] ?? null,
            'program_interest' => $validated['program_interest'] ?? null,
            'goal' => !empty($validated['goal']) ? trim($validated['goal']) : null,
            'preferred_date' => $validated['preferred_date'] ?? null,
            'message' => $validated['message'] ?? null,
            'status' => $status,
        ]);

        $notifyTo = SiteSetting::getValue('enquiry_notify_email');
        if (!empty($notifyTo)) {
            try {
                MailConfigurator::applyFromSettings();
                $planName = $enquiry->plan?->name ?? 'Not specified';
                $body = "New {$enquiry->enquiry_type} enquiry received:\n"
                    . "Name: {$enquiry->name}\n"
                    . "Phone: {$enquiry->phone}\n"
                    . "Email: " . ($enquiry->email ?: 'N/A') . "\n"
                    . "Goal: " . ($enquiry->goal ?: 'N/A') . "\n"
                    . "Plan: {$planName}\n"
                    . "Program: " . ($enquiry->program_interest ?: 'N/A') . "\n"
                    . "Message: " . ($enquiry->message ?: 'N/A');

                Mail::raw($body, function ($msg) use ($notifyTo, $enquiry) {
                    $msg->to($notifyTo)->subject("New Soul Train Enquiry: {$enquiry->name}");
                });

                $enquiry->update(['email_notification_sent' => true]);
            } catch (\Throwable $e) {
                $enquiry->update([
                    'email_notification_sent' => false,
                    'email_notification_error' => $e->getMessage(),
                ]);
            }
        }

        $msg = $validated['enquiry_type'] === 'trial'
            ? 'Your free trial request has been received and is pending confirmation from our Sector 20 team.'
            : 'Thank you! Your enquiry has been received by The Soul Train Gym & Spa team.';

        return back()->with('success', $msg);
    }
}
