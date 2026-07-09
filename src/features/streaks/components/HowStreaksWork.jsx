import Card from '../../../components/ui/Card/Card';
import { HOW_STREAKS_WORK } from '../services/streaksData';

const TipCard = ({ item }) => (
    <div className="flex items-start gap-3 p-3 bg-dark-900/60 rounded-xl border border-dark-700/40 hover:border-dark-600/60 transition-colors">
        <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.iconBg} flex items-center justify-center text-lg flex-shrink-0`}
            role="img" aria-label={item.title}
        >
            {item.icon}
        </div>
        <div>
            <p className="text-xs font-bold text-white leading-tight mb-1">{item.title}</p>
            <p className="text-[11px] text-gray-500 leading-relaxed">{item.desc}</p>
        </div>
    </div>
);

const HowStreaksWork = () => (
    <Card>
        <h2 className="text-sm font-bold text-white mb-3">How Streaks Work?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HOW_STREAKS_WORK.map((item) => (
                <TipCard key={item.id} item={item} />
            ))}
        </div>
    </Card>
);

export default HowStreaksWork;
