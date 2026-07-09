import Card from '../../../components/ui/Card/Card';
import { AI_GLANCE_STATS } from '../services/aiCoachData';

const AIGlancePanel = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">AI Coach at a Glance</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
            {AI_GLANCE_STATS.map((stat) => (
                <div key={stat.label} className="bg-dark-900/60 rounded-xl p-3 border border-dark-700/40">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-base mb-2`}
                        role="img" aria-label={stat.label}>
                        {stat.icon}
                    </div>
                    <p className="text-lg font-extrabold text-white leading-tight">{stat.value}</p>
                    <p className="text-[10px] font-semibold text-gray-400 leading-tight">{stat.label}</p>
                    {stat.sublabel && <p className="text-[9px] text-gray-600 mt-0.5">{stat.sublabel}</p>}
                </div>
            ))}
        </div>
    </Card>
);

export default AIGlancePanel;
