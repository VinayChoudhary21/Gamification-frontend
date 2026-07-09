import Card from '../../../components/ui/Card/Card';
import { LEVEL_JOURNEY_MILESTONES } from '../services/xpLevelData';

/* Stacked level hex badges with ascending bar chart */
const LevelBarsChart = () => {
    const heights = [60, 100, 145, 195, 235];

    return (
        <div className="flex items-end justify-center gap-3 mb-6 px-2">
            {LEVEL_JOURNEY_MILESTONES.map((m, i) => (
                <div key={m.level} className="flex flex-col items-center gap-2">
                    {/* Hex badge */}
                    <div
                        className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                        style={{
                            clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                            background: `linear-gradient(135deg, ${MILESTONE_COLORS[i][0]}, ${MILESTONE_COLORS[i][1]})`,
                        }}
                        aria-label={`Level ${m.level}`}
                    >
                        <span className="text-white font-extrabold text-sm">{m.level}</span>
                    </div>

                    {/* Bar */}
                    <div
                        className={`w-10 rounded-t-lg bg-gradient-to-t ${m.color} opacity-70`}
                        style={{ height: `${heights[i]}px` }}
                        aria-hidden="true"
                    />

                    {/* Label */}
                    <p className="text-[10px] text-gray-500 text-center whitespace-nowrap">{m.label}</p>
                </div>
            ))}
        </div>
    );
};

// Gradient pairs matching LEVEL_JOURNEY_MILESTONES colors
const MILESTONE_COLORS = [
    ['#38bdf8', '#0ea5e9'],
    ['#f472b6', '#ec4899'],
    ['#fb923c', '#f97316'],
    ['#818cf8', '#6366f1'],
    ['#fbbf24', '#f59e0b'],
];

/* Developer illustration using CSS art */
const DevIllustration = () => (
    <div className="flex justify-center mb-4">
        <div className="relative">
            {/* Person silhouette – laptop coder */}
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-primary-600/30 to-purple-600/30 border border-primary-500/20 flex items-center justify-center">
                <span className="text-7xl select-none" role="img" aria-label="Student coding">
                    🧑‍💻
                </span>
            </div>
            {/* Floating XP chips */}
            <div className="absolute -top-3 -right-4 px-2 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-[10px] font-bold text-emerald-400 animate-bounce">
                +150 XP
            </div>
            <div className="absolute top-4 -left-8 px-2 py-1 bg-primary-500/20 border border-primary-500/30 rounded-lg text-[10px] font-bold text-primary-400">
                +100 XP
            </div>
        </div>
    </div>
);

const JourneyIllustration = () => (
    <Card className="h-full flex flex-col">
        <h2 className="text-sm font-bold text-white text-center mb-4">Your Journey, Your Success</h2>

        {/* Level bars chart */}
        <LevelBarsChart />

        {/* Dev illustration */}
        <DevIllustration />

        {/* Motivational text */}
        <div className="text-center mt-auto pt-2">
            <p className="text-sm text-gray-400 mb-1">Stay consistent, keep learning, and enjoy the journey!</p>
            <p className="text-base font-extrabold text-white">The sky is not the limit!</p>
        </div>
    </Card>
);

export default JourneyIllustration;
