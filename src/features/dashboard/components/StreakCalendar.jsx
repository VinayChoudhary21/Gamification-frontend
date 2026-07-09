import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { FaChevronLeft, FaChevronRight, FaCheck } from 'react-icons/fa';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// May 2025: starts Thursday (offset 3 in Mon-grid)
// Current streak = days 5–21 (last completed streak block in red highlight)
// Active (green check) = days 8–22
// Today = 22
// Days 1-4 = previous month gray, 5-7 = streak start red, 8-22 = green check, 23-31 = future numbers

const buildCalendar = () => {
    const days = [];
    for (let d = 1; d <= 31; d++) {
        let type;
        if ([5, 6, 7].includes(d)) type = 'streak-start';   // red bg
        else if (d >= 8 && d <= 22) type = 'active';          // green check
        else if (d >= 23 && d <= 31) type = 'future';          // plain number
        else type = 'prev';            // gray
        days.push({ d, type });
    }
    return days;
};

const DAYS_DATA = buildCalendar();

const DayCell = ({ d, type }) => {
    if (type === 'active') {
        return (
            <div className="flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shadow-sm">
                    <FaCheck className="w-2.5 h-2.5 text-white" />
                </div>
            </div>
        );
    }
    if (type === 'streak-start') {
        return (
            <div className="flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-rose-500 flex items-center justify-center">
                    <span className="text-[9px] font-black text-white">{d}</span>
                </div>
            </div>
        );
    }
    if (type === 'future') {
        return (
            <div className="flex items-center justify-center">
                <span className="text-[9px] font-semibold text-gray-400">{d}</span>
            </div>
        );
    }
    // prev month — show grayed numbers for 1-4
    return (
        <div className="flex items-center justify-center">
            <span className="text-[9px] font-semibold text-gray-300">{d}</span>
        </div>
    );
};

const StreakCalendar = () => {
    const [month, setMonth] = useState('May 2025');

    return (
        <Card 
            className="border border-slate-200/80 bg-white flex flex-col justify-between"
            style={{
                height: '290px',
                padding: '16px',
                gap: '16px',
                borderRadius: '8px',
                opacity: 1,
                transform: 'rotate(0deg)'
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-[11px] font-extrabold text-[#1D1D42] uppercase tracking-wider leading-tight">
                    Streak<br />Calendar
                </h2>
                <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-gray-500 font-bold whitespace-nowrap">{month}</span>
                    <div className="flex items-center gap-0.5">
                        <button onClick={() => setMonth('Apr 2025')} aria-label="Previous month"
                            className="p-1 rounded border border-slate-200 text-gray-400 hover:text-gray-700 cursor-pointer bg-slate-50">
                            <FaChevronLeft className="w-2 h-2" />
                        </button>
                        <button onClick={() => setMonth('May 2025')} aria-label="Next month"
                            className="p-1 rounded border border-slate-200 text-gray-400 hover:text-gray-700 cursor-pointer bg-slate-50">
                            <FaChevronRight className="w-2 h-2" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Weekday row */}
            <div className="grid grid-cols-7 text-center">
                {DAYS.map((d, i) => (
                    <span key={i} className="text-[8px] font-black text-gray-400 uppercase">{d}</span>
                ))}
            </div>

            {/* Days grid — May starts on Thu = col index 3 */}
            <div className="grid grid-cols-7 gap-y-1">
                {/* Thursday offset: Mon(0) Tue(1) Wed(2) → 3 empty cells, then Thu */}
                {[0, 1, 2].map(i => <div key={`e${i}`} />)}
                {DAYS_DATA.map(({ d, type }) => (
                    <DayCell key={d} d={d} type={type} />
                ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-2 pt-1 border-t border-slate-100 flex-wrap">
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[8px] text-gray-500 font-semibold">Current Streak</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-400/70" />
                    <span className="text-[8px] text-gray-500 font-semibold">Active Day</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-slate-200" />
                    <span className="text-[8px] text-gray-500 font-semibold">Missed Day</span>
                </div>
            </div>
        </Card>
    );
};

export default StreakCalendar;
