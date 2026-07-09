import Card from '../../../components/ui/Card/Card';
import { UPCOMING_INTERVIEWS } from '../services/mockInterviewsData';

const URGENCY_STYLES = {
    today: 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/30',
    soon: 'text-amber-400 bg-amber-500/15 border border-amber-500/30',
    later: 'text-gray-400 bg-dark-700 border border-dark-600',
};

const InterviewRow = ({ item }) => (
    <div className="flex items-center gap-3 py-2.5 border-b border-dark-700/40 last:border-0 hover:bg-dark-700/20 transition-colors rounded-xl px-1 -mx-1">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.iconBg} flex items-center justify-center text-base flex-shrink-0`}
            role="img" aria-label={item.title}>
            {item.icon}
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-200 leading-tight truncate">{item.title}</p>
            <p className="text-[10px] text-gray-600 mt-0.5 truncate">{item.subtitle}</p>
        </div>
        <div className="text-right flex-shrink-0">
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${URGENCY_STYLES[item.urgency]}`}>
                {item.date}
            </span>
            <p className="text-[10px] text-gray-600 mt-0.5">{item.time}</p>
        </div>
    </div>
);

const UpcomingInterviews = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Upcoming Interviews</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
        </div>
        <div>
            {UPCOMING_INTERVIEWS.map((item) => (
                <InterviewRow key={item.id} item={item} />
            ))}
        </div>
    </Card>
);

export default UpcomingInterviews;
