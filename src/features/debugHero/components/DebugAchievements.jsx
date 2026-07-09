import Card from '../../../components/ui/Card/Card';
import { RECENT_DEBUG_ACHIEVEMENTS } from '../services/debugHeroData';

const DebugAchievements = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Recent Achievements</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
        </div>
        <div className="space-y-2.5">
            {RECENT_DEBUG_ACHIEVEMENTS.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-base flex-shrink-0`}
                        role="img" aria-label={item.title}>
                        {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-200 leading-tight">{item.title}</p>
                        <p className="text-[10px] text-gray-600 mt-0.5 leading-tight truncate">{item.desc}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 flex-shrink-0">{item.xp}</span>
                </div>
            ))}
        </div>
    </Card>
);

export default DebugAchievements;
