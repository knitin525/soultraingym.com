import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

function formatStoryDate(val) {
    if (!val) return '';
    const d = String(val).slice(0, 10);
    const parsed = new Date(`${d}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return d;
    return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function BeforeAfterSlider({
    beforeImage,
    afterImage,
    beforeDate,
    afterDate,
    memberName = 'Member',
    heightClass = 'h-72 sm:h-80',
}) {
    const [position, setPosition] = useState(50);

    if (!beforeImage && !afterImage) {
        return null;
    }

    if (!beforeImage || !afterImage) {
        const src = afterImage || beforeImage;
        const label = afterImage ? 'After' : 'Before';
        const dateText = formatStoryDate(afterImage ? afterDate : beforeDate);
        return (
            <div className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-slate-900 border border-slate-200`}>
                <img src={src} alt={`${memberName} ${label}`} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/85 text-white text-xs font-semibold">
                    {label}{dateText ? ` · ${dateText}` : ''}
                </span>
            </div>
        );
    }

    const beforeLabel = formatStoryDate(beforeDate);
    const afterLabel = formatStoryDate(afterDate);

    return (
        <div className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-slate-900 border border-slate-200 select-none`}>
            <img
                src={afterImage}
                alt={`${memberName} after photo`}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            <div
                className="absolute inset-0 pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
                <img
                    src={beforeImage}
                    alt={`${memberName} before photo`}
                    className="w-full h-full object-cover"
                />
            </div>

            <div
                className="absolute inset-y-0 w-0.5 bg-amber-400 shadow-[0_0_8px_rgba(0,0,0,0.6)] pointer-events-none z-10"
                style={{ left: `${position}%` }}
            >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-400 text-slate-950 shadow-lg border-2 border-white flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                </div>
            </div>

            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-slate-900/85 text-white text-[11px] font-semibold backdrop-blur-xs pointer-events-none">
                Before{beforeLabel ? ` · ${beforeLabel}` : ''}
            </span>
            <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 text-[11px] font-bold shadow pointer-events-none">
                After{afterLabel ? ` · ${afterLabel}` : ''}
            </span>

            <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 rounded-full bg-slate-950/75 text-white text-[11px] font-medium pointer-events-none">
                Slide to compare
            </span>

            <input
                type="range"
                min="0"
                max="100"
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label={`Before and after comparison slider for ${memberName}`}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 touch-pan-y"
            />
        </div>
    );
}
