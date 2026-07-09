import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { DEBUG_CHALLENGES } from '../services/debugHeroData';

const BTN_COLORS = {
    success: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    warning: 'bg-amber-500 hover:bg-amber-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    primary: 'gradient-primary text-white',
};

const ChallengeCard = ({ challenge }) => (
    <div className="bg-dark-900/60 border border-dark-700/40 rounded-xl p-4 flex flex-col gap-3 hover:border-dark-600 transition-colors">
        {/* Difficulty badge */}
        <span className={`self-start text-[10px] font-bold px-2 py-0.5 rounded border ${challenge.diffBg} ${challenge.diffColor}`}>
            {challenge.difficulty}
        </span>

        {/* Title */}
        <div>
            <p className="text-xs font-bold text-white leading-tight mb-0.5">{challenge.title}</p>
            <div className="flex items-center gap-1.5">
                <span className="text-sm">{challenge.langIcon}</span>
                <span className="text-[10px] text-gray-500">{challenge.language}</span>
                <span className="text-gray-700">·</span>
                <span className="text-[10px] font-bold text-primary-400">+{challenge.points} Points</span>
            </div>
        </div>

        {/* Description */}
        <p className="text-[10px] text-gray-600 leading-relaxed flex-1">{challenge.desc}</p>

        {/* CTA */}
        <button
            className={`w-full py-2 rounded-lg text-xs font-bold transition-all duration-200 ${BTN_COLORS[challenge.btnColor]}`}
            aria-label={`Start ${challenge.title} challenge`}
        >
            Start Challenge
        </button>
    </div>
);

const DebugChallenges = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <div>
                <h2 className="text-sm font-bold text-white">Debug Challenges</h2>
                <p className="text-[10px] text-gray-600 mt-0.5">Solve bugs, fix code and become a true Debug Hero.</p>
            </div>
            <Link to="/debug-hero/challenges" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                View All Challenges →
            </Link>
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            {DEBUG_CHALLENGES.map((c) => <ChallengeCard key={c.id} challenge={c} />)}
        </div>
    </Card>
);

export default DebugChallenges;
