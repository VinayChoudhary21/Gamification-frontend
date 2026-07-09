import Card from '../../../components/ui/Card/Card';
import { REPORTS_STATS } from '../services/reportsData';
import { FaBookOpen, FaClipboardList, FaBullseye, FaCheckSquare, FaChartLine } from 'react-icons/fa';

const SparklineChart = ({ data, color }) => {
    if (!data || data.length === 0) return null;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    // Map data to SVG coordinates (width: 120, height: 24)
    const points = data
        .map((val, idx) => {
            const x = idx * (120 / (data.length - 1));
            // y goes from 2 (padding top) to 22 (padding bottom)
            const y = 22 - ((val - min) / range) * 18;
            return `${x},${y}`;
        })
        .join(' L ');

    const linePath = `M ${points}`;
    // Construct closed path for gradient fill
    const fillPath = `${linePath} L 120,24 L 0,24 Z`;

    return (
        <div className="w-full h-8 mt-2 overflow-hidden select-none">
            <svg className="w-full h-full" viewBox="0 0 120 24" fill="none" preserveAspectRatio="none">
                {/* Gradient Definition */}
                <defs>
                    <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.25" />
                        <stop offset="100%" stopColor={color} stopOpacity="0.0" />
                    </linearGradient>
                </defs>
                {/* Fill Area */}
                <path d={fillPath} fill={`url(#grad-${color})`} />
                {/* Line Path */}
                <path d={linePath} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
};

const StatIcon = ({ type, iconBg }) => {
    const ICON_MAP = {
        study: <FaBookOpen className="w-4 h-4 text-white" />,
        lessons: <FaClipboardList className="w-4 h-4 text-white" />,
        quiz: <FaBullseye className="w-4 h-4 text-white" />,
        tasks: <FaCheckSquare className="w-4 h-4 text-white" />,
        progress: <FaChartLine className="w-4 h-4 text-white" />,
    };

    return (
        <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${iconBg} flex items-center justify-center flex-shrink-0`}
            aria-hidden="true"
        >
            {ICON_MAP[type]}
        </div>
    );
};

const StatCard = ({ icon, iconBg, label, value, subLabel, data, color, valueColor = 'text-white' }) => (
    <Card className="flex-1 min-w-0 p-3 pb-2 flex flex-col justify-between">
        <div className="flex items-start gap-2.5">
            <StatIcon type={icon} iconBg={iconBg} />
            <div className="min-w-0">
                <p className="text-[10px] text-gray-500 font-bold tracking-wide uppercase">{label}</p>
                <p className={`text-lg font-extrabold leading-tight mt-0.5 ${valueColor}`}>{value}</p>
                <p className="text-[9px] font-bold text-emerald-400 mt-0.5">
                    {subLabel}
                </p>
            </div>
        </div>

        {/* Mini Wave Sparkline */}
        <SparklineChart data={data} color={color} />
    </Card>
);

const ReportsStatsRow = () => {
    const s = REPORTS_STATS;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Total Study Time */}
            <StatCard
                icon="study"
                iconBg="from-purple-500 to-indigo-600"
                label={s.totalStudyTime.label}
                value={s.totalStudyTime.value}
                subLabel={s.totalStudyTime.change}
                data={s.totalStudyTime.sparkline}
                color="#c084fc"
                valueColor="text-purple-400"
            />

            {/* Lessons Completed */}
            <StatCard
                icon="lessons"
                iconBg="from-blue-500 to-sky-600"
                label={s.lessonsCompleted.label}
                value={s.lessonsCompleted.value}
                subLabel={s.lessonsCompleted.change}
                data={s.lessonsCompleted.sparkline}
                color="#38bdf8"
                valueColor="text-sky-400"
            />

            {/* Quiz Score */}
            <StatCard
                icon="quiz"
                iconBg="from-emerald-500 to-teal-600"
                label={s.quizScore.label}
                value={s.quizScore.value}
                subLabel={s.quizScore.change}
                data={s.quizScore.sparkline}
                color="#34d399"
                valueColor="text-emerald-400"
            />

            {/* Tasks Completed */}
            <StatCard
                icon="tasks"
                iconBg="from-amber-500 to-orange-600"
                label={s.tasksCompleted.label}
                value={s.tasksCompleted.value}
                subLabel={s.tasksCompleted.change}
                data={s.tasksCompleted.sparkline}
                color="#fbbf24"
                valueColor="text-amber-400"
            />

            {/* Overall Progress */}
            <StatCard
                icon="progress"
                iconBg="from-indigo-500 to-purple-600"
                label={s.overallProgress.label}
                value={s.overallProgress.value}
                subLabel={s.overallProgress.change}
                data={s.overallProgress.sparkline}
                color="#818cf8"
                valueColor="text-indigo-400"
            />
        </div>
    );
};

export default ReportsStatsRow;
export { SparklineChart };
