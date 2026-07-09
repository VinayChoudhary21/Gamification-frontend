import Card from '../../../components/ui/Card/Card';
import { RECENT_ACHIEVEMENTS } from '../services/brainGymData';
import { FaBolt, FaBullseye, FaBrain, FaFire } from 'react-icons/fa';

const ICONS = {
    bolt: FaBolt,
    target: FaBullseye,
    brain: FaBrain,
    fire: FaFire,
};

const ICON_STYLES = {
    purple: 'bg-purple-500/20 text-purple-400',
    orange: 'bg-orange-500/20 text-orange-400',
    green: 'bg-emerald-500/20 text-emerald-400',
    blue: 'bg-blue-500/20 text-blue-400',
};

const AchievementItem = ({ title, description, points, time, icon, iconColor }) => {
    const IconComponent = ICONS[icon] || FaBolt;
    const styleClass = ICON_STYLES[iconColor] || ICON_STYLES.purple;

    return (
        <div className="flex items-center gap-3.5 group hover:bg-dark-700/10 p-1.5 rounded-xl transition-colors duration-200">
            {/* Left: Icon circle */}
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200 ${styleClass}`}>
                <IconComponent className="w-4.5 h-4.5" />
            </div>

            {/* Center: Title & Description */}
            <div className="flex-1 min-w-0">
                <h3 className="text-xs font-bold text-white leading-snug">{title}</h3>
                <p className="text-[10px] text-gray-500 truncate leading-snug">{description}</p>
            </div>

            {/* Right: Score/Points & Time */}
            <div className="text-right flex-shrink-0">
                <span className="text-xs font-extrabold text-emerald-400 block">{points}</span>
                <span className="text-[9px] text-gray-600 font-semibold">{time}</span>
            </div>
        </div>
    );
};

const RecentAchievementsList = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Recent Achievements</h2>
                <button
                    onClick={() => {}}
                    className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All &gt;
                </button>
            </div>

            {/* List */}
            <div className="space-y-2.5">
                {RECENT_ACHIEVEMENTS.map((item) => (
                    <AchievementItem key={item.id} {...item} />
                ))}
            </div>
        </Card>
    );
};

export default RecentAchievementsList;
