import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { TOPIC_CARDS } from '../services/sqlArenaData';

const TopicCard = ({ topic }) => (
    <div className="bg-dark-900/60 border border-dark-700/40 rounded-xl p-3 hover:border-dark-600/60 transition-colors cursor-pointer group">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-xl mb-2 group-hover:scale-110 transition-transform`}
            role="img" aria-label={topic.label}>
            {topic.icon}
        </div>
        <p className="text-xs font-bold text-white leading-tight mb-0.5">{topic.label}</p>
        <p className="text-[10px] text-gray-600 mb-2">{topic.done}/{topic.total} Problems</p>
        <ProgressBar value={topic.pct} max={100} size="xs" color="primary" />
        <p className="text-[10px] text-gray-500 mt-1">{topic.pct}%</p>
    </div>
);

const PracticeByTopic = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <div>
                <h2 className="text-sm font-bold text-white">Practice by Topic</h2>
                <p className="text-[10px] text-gray-600 mt-0.5">Master different SQL concepts step by step.</p>
            </div>
            <Link to="/sql-arena/topics" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                View All Topics →
            </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {TOPIC_CARDS.map((t) => <TopicCard key={t.id} topic={t} />)}
        </div>
    </Card>
);

export default PracticeByTopic;
