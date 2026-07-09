import Card from '../../../components/ui/Card/Card';
import { RECENT_ACHIEVEMENTS } from '../services/sqlArenaData';

const AchievementCard = ({ item }) => (
    <div className="flex flex-col items-center text-center p-3 bg-dark-900/60 border border-dark-700/40 rounded-xl hover:border-dark-600 transition-colors">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl mb-2`}
            role="img" aria-label={item.label}>
            {item.icon}
        </div>
        <p className="text-xs font-bold text-white leading-tight mb-0.5">{item.label}</p>
        <p className="text-[10px] text-gray-600 mb-1.5 leading-tight">{item.desc}</p>
        <span className="text-[10px] font-bold text-primary-400">{item.xp}</span>
        <span className="text-[10px] text-emerald-400 font-semibold mt-0.5">{item.status}</span>
    </div>
);

const SQLAchievements = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Recent Achievements</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {RECENT_ACHIEVEMENTS.map((a) => <AchievementCard key={a.id} item={a} />)}
        </div>
    </Card>
);

export default SQLAchievements;
