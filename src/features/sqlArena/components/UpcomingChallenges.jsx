import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { UPCOMING_CHALLENGES } from '../services/sqlArenaData';

const URGENCY_STYLES = {
    today: 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/30',
    soon: 'text-amber-400 bg-amber-500/15 border border-amber-500/30',
    later: 'text-gray-400 bg-dark-700 border border-dark-600',
};

const ChallengeRow = ({ challenge }) => (
    <div className="flex items-center gap-3 py-2.5 border-b border-dark-700/40 last:border-0">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${challenge.iconBg} flex items-center justify-center text-base flex-shrink-0`}
            role="img" aria-label={challenge.title}>
            {challenge.icon}
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-200 leading-tight truncate">{challenge.title}</p>
            <p className="text-[10px] text-gray-600 mt-0.5">{challenge.desc}</p>
        </div>
        <div className="text-right flex-shrink-0">
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${URGENCY_STYLES[challenge.urgency]}`}>
                {challenge.date}
            </span>
            <p className="text-[10px] text-gray-600 mt-0.5">{challenge.time}</p>
        </div>
    </div>
);

const UpcomingChallenges = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Upcoming Challenges</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
        </div>
        <div>
            {UPCOMING_CHALLENGES.map((c) => <ChallengeRow key={c.id} challenge={c} />)}
        </div>
        <Button variant="primary" size="sm" fullWidth className="mt-3">
            Participate Now
        </Button>
    </Card>
);

export default UpcomingChallenges;
