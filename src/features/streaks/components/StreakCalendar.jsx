import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { CALENDAR, WEEKDAYS } from '../services/streaksData';
import { FaChevronLeft, FaChevronRight, FaQuestionCircle } from 'react-icons/fa';

const DAY_STYLES = {
    today: 'bg-primary-500 text-white font-extrabold ring-2 ring-primary-300/50 rounded-full',
    active: 'text-orange-400',
    missed: 'text-gray-700',
    future: 'text-gray-700',
};

const DayCell = ({ day }) => {
    const cls = DAY_STYLES[day.type] || DAY_STYLES.future;
    const showFire = day.type === 'active' || day.type === 'today';

    return (
        <div className="flex flex-col items-center gap-0.5 py-1">
            <span className={`text-xs w-7 h-7 flex items-center justify-center ${cls}`}>
                {day.day}
            </span>
            {showFire && <span className="text-xs leading-none" aria-hidden="true">🔥</span>}
            {day.type === 'missed' && <span className="text-[10px] text-gray-700">—</span>}
        </div>
    );
};

const StreakCalendar = () => {
    const [month] = useState(CALENDAR.month);

    return (
        <Card>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-white">Streak Calendar</h2>
                    <FaQuestionCircle className="w-3 h-3 text-gray-600" aria-label="Info" />
                </div>
                <div className="flex items-center gap-2">
                    <button aria-label="Previous month" className="p-1 rounded text-gray-500 hover:text-gray-300 transition-colors">
                        <FaChevronLeft className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-semibold text-gray-300">{month}</span>
                    <button aria-label="Next month" className="p-1 rounded text-gray-500 hover:text-gray-300 transition-colors">
                        <FaChevronRight className="w-3 h-3" />
                    </button>
                </div>
            </div>

            {/* Weekday headers */}
            <div className="grid grid-cols-7 mb-1">
                {WEEKDAYS.map((d) => (
                    <div key={d} className="text-center text-[10px] text-gray-600 font-semibold py-1">{d}</div>
                ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7">
                {/* Offset for Thursday start */}
                {Array.from({ length: CALENDAR.startOffset }).map((_, i) => (
                    <div key={`offset-${i}`} className="py-1" />
                ))}
                {CALENDAR.days.map((day) => (
                    <DayCell key={day.day} day={day} />
                ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-dark-700/60 flex-wrap">
                <LegendItem color="bg-primary-500" label="Current Streak" />
                <LegendItem color="bg-orange-500/40" label="Previous Streak" />
                <LegendItem color="bg-dark-600" label="No Activity" />
                <LegendItem color="bg-dark-700" label="Future Day" outline />
            </div>
        </Card>
    );
};

const LegendItem = ({ color, label, outline }) => (
    <div className="flex items-center gap-1.5">
        <div className={`w-3 h-3 rounded-full ${outline ? 'border border-dark-500' : color}`} aria-hidden="true" />
        <span className="text-[10px] text-gray-500">{label}</span>
    </div>
);

export default StreakCalendar;
