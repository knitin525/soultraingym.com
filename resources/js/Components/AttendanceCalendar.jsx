import React, { useState } from 'react';
import { CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Clock, Fingerprint, XCircle } from 'lucide-react';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const statusStyles = {
    present: {
        cell: 'bg-blue-50 border-blue-200 text-blue-950 hover:border-blue-400',
        dot: 'bg-blue-700',
        label: 'Present',
    },
    absent: {
        cell: 'bg-red-50/70 border-red-200/80 text-red-900 hover:border-red-300',
        dot: 'bg-red-600',
        label: 'Absent',
    },
    leave: {
        cell: 'bg-slate-100 border-slate-300 text-slate-800',
        dot: 'bg-slate-500',
        label: 'Leave / Holiday',
    },
    holiday: {
        cell: 'bg-slate-100 border-slate-300 text-slate-800',
        dot: 'bg-slate-500',
        label: 'Gym Holiday',
    },
    pending: {
        cell: 'bg-white border-blue-500 ring-2 ring-blue-100 text-slate-900',
        dot: 'bg-blue-400',
        label: 'Today (No check-in yet)',
    },
    upcoming: {
        cell: 'bg-slate-50/60 border-slate-200/70 text-slate-400',
        dot: 'bg-slate-300',
        label: 'Upcoming',
    },
    not_enrolled: {
        cell: 'bg-slate-50/40 border-slate-100 text-slate-300',
        dot: 'bg-slate-200',
        label: 'Before Join Date',
    },
};

export default function AttendanceCalendar({ calendar, onMonthChange }) {
    const [selectedDate, setSelectedDate] = useState(null);

    if (!calendar) return null;

    const { monthLabel, prevMonth, nextMonth, canGoNext, leadingEmptyCells, days, summary, punchMachine } = calendar;
    const selectedDay = days.find((d) => d.date === selectedDate) || days.find((d) => d.isToday) || days[0];

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                        <CalendarDays className="w-5 h-5" />
                    </div>
                    <div>
                        <h2 className="font-extrabold text-sm sm:text-base text-slate-900">Monthly Gym Attendance</h2>
                        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1">
                                <Fingerprint className="w-3.5 h-3.5 text-blue-700" />
                                Punch ID: <strong className="text-slate-700">{punchMachine?.biometricCode}</strong>
                            </span>
                            <span className="text-slate-300">·</span>
                            <span>{punchMachine?.hasMachineLogs ? 'Synced with Punch Machine' : 'Punch Machine Sync Ready'}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 self-start sm:self-auto">
                    <button
                        type="button"
                        onClick={() => onMonthChange(prevMonth)}
                        aria-label="Previous month"
                        className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="min-w-[130px] text-center text-xs sm:text-sm font-bold text-slate-900 px-2">
                        {monthLabel}
                    </div>
                    <button
                        type="button"
                        disabled={!canGoNext}
                        onClick={() => onMonthChange(nextMonth)}
                        aria-label="Next month"
                        className={`p-2 rounded-lg border border-slate-200 ${
                            canGoNext ? 'text-slate-700 hover:bg-slate-50 cursor-pointer' : 'text-slate-300 cursor-not-allowed'
                        }`}
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="p-5 space-y-5">
                {/* Summary Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl bg-blue-50/70 border border-blue-200/80 p-3.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-blue-800">Present Days</div>
                        <div className="text-2xl font-extrabold text-blue-950 mt-0.5 flex items-baseline gap-1">
                            {summary.presentDays}
                            <span className="text-xs font-medium text-blue-700">days</span>
                        </div>
                    </div>
                    <div className="rounded-xl bg-red-50/60 border border-red-200/70 p-3.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-red-700">Absent Days</div>
                        <div className="text-2xl font-extrabold text-red-700 mt-0.5 flex items-baseline gap-1">
                            {summary.absentDays}
                            <span className="text-xs font-medium text-red-600">days</span>
                        </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Attendance Rate</div>
                        <div className="text-2xl font-extrabold text-slate-900 mt-0.5">{summary.attendanceRate}%</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tracked Days</div>
                        <div className="text-2xl font-extrabold text-slate-900 mt-0.5 flex items-baseline gap-1">
                            {summary.trackedDays}
                            <span className="text-xs font-medium text-slate-500">/ {summary.daysInMonth}</span>
                        </div>
                    </div>
                </div>

                {/* Weekday Headers */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
                    {weekdays.map((wd) => (
                        <div key={wd} className="text-[11px] font-bold uppercase tracking-wider text-slate-400 py-1">
                            {wd}
                        </div>
                    ))}
                </div>

                {/* Calendar Days Grid */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                    {Array.from({ length: leadingEmptyCells }).map((_, idx) => (
                        <div key={`empty-${idx}`} className="h-14 sm:h-16 rounded-xl bg-slate-50/30" />
                    ))}

                    {days.map((d) => {
                        const style = statusStyles[d.status] || statusStyles.upcoming;
                        const isSelected = selectedDay?.date === d.date;
                        return (
                            <button
                                key={d.date}
                                type="button"
                                onClick={() => setSelectedDate(d.date)}
                                className={`h-14 sm:h-16 rounded-xl border p-1.5 sm:p-2 flex flex-col justify-between text-left transition-all cursor-pointer ${style.cell} ${
                                    isSelected ? 'ring-2 ring-blue-700 ring-offset-1' : ''
                                }`}
                            >
                                <div className="flex items-center justify-between w-full">
                                    <span className="text-xs sm:text-sm font-bold leading-none">{d.day}</span>
                                    <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                                </div>
                                <div className="text-[10px] leading-tight truncate font-medium">
                                    {d.status === 'present'
                                        ? d.checkInTime || 'Present'
                                        : d.status === 'absent'
                                        ? 'Absent'
                                        : d.isToday
                                        ? 'Today'
                                        : ''}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Selected Day Detail + Legend */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                    {selectedDay && (
                        <div className="flex flex-wrap items-center gap-2 text-slate-700">
                            <span className="font-bold text-slate-900">{selectedDay.date}:</span>
                            <span className="inline-flex items-center gap-1 font-semibold">
                                {selectedDay.status === 'present' ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-700" />
                                ) : selectedDay.status === 'absent' ? (
                                    <XCircle className="w-3.5 h-3.5 text-red-600" />
                                ) : (
                                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                                )}
                                {(statusStyles[selectedDay.status] || statusStyles.upcoming).label}
                            </span>
                            {selectedDay.checkInTime && (
                                <span className="text-slate-500">
                                    · Check-in: <strong>{selectedDay.checkInTime}</strong>
                                    {selectedDay.checkOutTime ? ` · Out: ${selectedDay.checkOutTime}` : ''}
                                </span>
                            )}
                            {selectedDay.source && (
                                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px]">
                                    {selectedDay.source === 'punch_machine' ? 'Biometric Punch' : 'Front Desk'}
                                </span>
                            )}
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-700" />
                            Present
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                            Absent
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                            Upcoming / Pre-Join
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
