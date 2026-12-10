<?php

namespace App\Support;

use App\Models\Member;
use Carbon\Carbon;

class AttendanceCalendarBuilder
{
    public static function buildForMonth(Member $member, ?string $monthParam = null): array
    {
        $now = Carbon::now('Asia/Kolkata');
        $todayStr = $now->toDateString();

        try {
            $monthStart = $monthParam && preg_match('/^\d{4}-\d{2}$/', $monthParam)
                ? Carbon::createFromFormat('Y-m', $monthParam, 'Asia/Kolkata')->startOfMonth()
                : $now->copy()->startOfMonth();
        } catch (\Throwable) {
            $monthStart = $now->copy()->startOfMonth();
        }

        $monthEnd = $monthStart->copy()->endOfMonth();
        $joinedDate = $member->joined_at
            ? Carbon::createFromFormat('Y-m-d', $member->joined_at->format('Y-m-d'), 'Asia/Kolkata')->startOfDay()
            : $monthStart->copy();

        $records = $member->attendances()
            ->whereBetween('attendance_date', [$monthStart->toDateString(), $monthEnd->toDateString()])
            ->get()
            ->keyBy(fn ($row) => Carbon::parse($row->attendance_date)->toDateString());

        $days = [];
        $presentDays = 0;
        $absentDays = 0;
        $leaveDays = 0;
        $trackedDays = 0;

        $cursor = $monthStart->copy();
        while ($cursor->lte($monthEnd)) {
            $dateStr = $cursor->toDateString();
            $record = $records->get($dateStr);
            $isToday = $dateStr === $todayStr;
            $isFuture = $cursor->gt($now->copy()->startOfDay());
            $beforeJoin = $cursor->lt($joinedDate);

            if ($record) {
                $status = $record->status;
                if ($status === 'present') {
                    $presentDays++;
                    $trackedDays++;
                } elseif ($status === 'absent') {
                    $absentDays++;
                    $trackedDays++;
                } elseif ($status === 'leave') {
                    $leaveDays++;
                }
            } elseif ($beforeJoin) {
                $status = 'not_enrolled';
            } elseif ($isFuture) {
                $status = 'upcoming';
            } elseif ($isToday) {
                $status = 'pending';
            } else {
                $status = 'absent';
                $absentDays++;
                $trackedDays++;
            }

            $days[] = [
                'date' => $dateStr,
                'day' => $cursor->day,
                'weekday' => $cursor->dayOfWeekIso, // 1 = Mon .. 7 = Sun
                'isToday' => $isToday,
                'status' => $status,
                'checkInTime' => $record?->check_in_at
                    ? Carbon::parse($record->check_in_at)->timezone('Asia/Kolkata')->format('h:i A')
                    : null,
                'checkOutTime' => $record?->check_out_at
                    ? Carbon::parse($record->check_out_at)->timezone('Asia/Kolkata')->format('h:i A')
                    : null,
                'source' => $record?->source,
                'deviceId' => $record?->device_id,
                'notes' => $record?->notes,
            ];

            $cursor->addDay();
        }

        $attendanceRate = $trackedDays > 0
            ? (int) round(($presentDays / $trackedDays) * 100)
            : 0;

        return [
            'month' => $monthStart->format('Y-m'),
            'monthLabel' => $monthStart->format('F Y'),
            'prevMonth' => $monthStart->copy()->subMonth()->format('Y-m'),
            'nextMonth' => $monthStart->copy()->addMonth()->format('Y-m'),
            'canGoNext' => $monthStart->lt($now->copy()->startOfMonth()),
            'leadingEmptyCells' => $monthStart->dayOfWeekIso - 1, // Mon-first grid
            'days' => $days,
            'summary' => [
                'presentDays' => $presentDays,
                'absentDays' => $absentDays,
                'leaveDays' => $leaveDays,
                'trackedDays' => $trackedDays,
                'attendanceRate' => $attendanceRate,
                'daysInMonth' => $monthEnd->day,
            ],
            'punchMachine' => [
                'biometricCode' => $member->biometric_code ?: $member->member_code,
                'hasMachineLogs' => $records->contains(fn ($r) => $r->source === 'punch_machine'),
            ],
        ];
    }
}
