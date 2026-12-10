<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Member;
use App\Models\MemberAttendance;
use App\Models\SiteSetting;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PunchWebhookController extends Controller
{
    public function sync(Request $request): JsonResponse
    {
        $configuredSecret = SiteSetting::getDecrypted('punch_machine_secret')
            ?: config('services.punch_machine.secret');

        $providedToken = (string) ($request->header('X-Punch-Token') ?: $request->input('token', ''));

        if (empty($configuredSecret) || !hash_equals((string) $configuredSecret, $providedToken)) {
            return response()->json(['message' => 'Unauthorized punch machine token.'], 401);
        }

        $events = $request->has('punches') && is_array($request->input('punches'))
            ? $request->input('punches')
            : [$request->all()];

        $processed = 0;
        $unmatched = [];

        foreach ($events as $event) {
            if (!is_array($event)) {
                continue;
            }

            $identifier = trim((string) ($event['biometric_code'] ?? $event['device_user_id'] ?? $event['member_code'] ?? ''));
            if ($identifier === '') {
                continue;
            }

            $member = Member::query()
                ->where('biometric_code', $identifier)
                ->orWhere('member_code', $identifier)
                ->first();

            if (!$member) {
                $unmatched[] = $identifier;
                continue;
            }

            $punchedAt = !empty($event['punched_at'])
                ? Carbon::parse($event['punched_at'], 'Asia/Kolkata')
                : Carbon::now('Asia/Kolkata');

            $dateStr = $punchedAt->toDateString();
            $eventType = strtolower((string) ($event['event_type'] ?? 'in'));

            $existing = MemberAttendance::query()
                ->where('member_id', $member->id)
                ->where('attendance_date', $dateStr)
                ->first();

            $checkInAt = $existing?->check_in_at;
            $checkOutAt = $existing?->check_out_at;

            if ($eventType === 'out') {
                $checkOutAt = $punchedAt;
                if (!$checkInAt) {
                    $checkInAt = $punchedAt;
                }
            } else {
                if (!$checkInAt || $punchedAt->lt($checkInAt)) {
                    $checkInAt = $punchedAt;
                } elseif ($punchedAt->gt($checkInAt)) {
                    $checkOutAt = $punchedAt;
                }
            }

            MemberAttendance::query()->updateOrCreate(
                [
                    'member_id' => $member->id,
                    'attendance_date' => $dateStr,
                ],
                [
                    'status' => 'present',
                    'check_in_at' => $checkInAt,
                    'check_out_at' => $checkOutAt,
                    'source' => 'punch_machine',
                    'device_id' => $event['device_id'] ?? $request->input('device_id'),
                    'device_user_id' => $identifier,
                    'raw_payload' => $event,
                ]
            );

            $processed++;
        }

        return response()->json([
            'processed' => $processed,
            'unmatched' => $unmatched,
        ]);
    }
}
