import { Link } from 'react-router-dom';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { DEBUG_CATEGORIES } from '../services/debugHeroData';

const CategoryCard = ({ cat }) => (
    <div className="flex-1 min-w-[120px] bg-dark-900/60 border border-dark-700/40 rounded-xl p-3 hover:border-dark-600 transition-colors">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl mb-2`}
            role="img" aria-label={cat.label}>
            {cat.icon}
        </div>
        <p className="text-xs font-bold text-white leading-tight mb-0.5">{cat.label}</p>
        <p className="text-[10px] text-gray-600 mb-2">{cat.count} Challenges</p>
        <ProgressBar value={cat.solved} max={100} size="xs" color="primary" />
        <p className="text-[10px] text-gray-500 mt-1">{cat.solved}% Solved</p>
    </div>
);

const DebugCategories = () => (
    <div>
        <div className="flex items-center justify-between mb-3">
            <div>
                <h2 className="text-sm font-bold text-white">Debug Categories</h2>
                <p className="text-[10px] text-gray-600 mt-0.5">Practice debugging by category and improve your skills.</p>
            </div>
            <Link to="/debug-hero/categories" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                View All Categories →
            </Link>
        </div>
        <div className="flex gap-3 flex-wrap">
            {DEBUG_CATEGORIES.map((cat) => (
                <CategoryCard key={cat.id} cat={cat} />
            ))}
        </div>
    </div>
);

export default DebugCategories;
