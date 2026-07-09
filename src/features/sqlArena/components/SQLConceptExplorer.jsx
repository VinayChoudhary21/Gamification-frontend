import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { CONCEPT_TOPICS } from '../services/sqlArenaData';

const SQLConceptExplorer = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <div>
                <h2 className="text-sm font-bold text-white">SQL Concept Explorer</h2>
                <p className="text-[10px] text-gray-600 mt-0.5">Learn and practice SQL concepts with examples.</p>
            </div>
            <Link to="/sql-arena/concepts" className="text-xs text-primary-400 hover:text-primary-300 transition-colors whitespace-nowrap">
                Explore All Concepts →
            </Link>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {CONCEPT_TOPICS.map((topic) => (
                <button
                    key={topic}
                    className="flex-shrink-0 px-3 py-1.5 bg-dark-900/60 border border-dark-700 rounded-lg text-xs text-gray-400
                     hover:border-primary-500/50 hover:text-primary-400 hover:bg-primary-500/5 transition-all whitespace-nowrap"
                >
                    {topic}
                </button>
            ))}
        </div>
    </Card>
);

export default SQLConceptExplorer;
