import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { DIFFICULTY_LEVELS } from '../services/sqlArenaData';

const BTN_COLORS = {
    success: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    warning: 'bg-amber-500 hover:bg-amber-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    primary: 'gradient-primary text-white',
};

/* Syntax-highlighted SQL code snippet */
const SQLCodeSnippet = () => (
    <div className="bg-dark-900 border border-dark-700 rounded-xl p-4 font-mono text-xs leading-relaxed">
        <span className="text-primary-400 font-bold">SELECT </span>
        <span className="text-white">* </span>
        <span className="text-primary-400 font-bold">FROM </span>
        <span className="text-emerald-400">users</span>
        <br />
        <span className="text-primary-400 font-bold">WHERE </span>
        <span className="text-white">score </span>
        <span className="text-amber-400">&gt; </span>
        <span className="text-rose-400">90</span>
        <br />
        <span className="text-primary-400 font-bold">ORDER BY </span>
        <span className="text-white">score </span>
        <span className="text-primary-400 font-bold">DESC</span>
        <span className="text-gray-500">;</span>
        <div className="mt-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">SQL</span>
            </div>
            <span className="text-emerald-400 font-bold text-xs">SQL</span>
        </div>
    </div>
);

const DifficultyCard = ({ level }) => (
    <div className={`rounded-xl border ${level.border} ${level.bg} p-3 flex flex-col gap-2`}>
        <p className={`text-sm font-extrabold ${level.color}`}>{level.label}</p>
        <p className="text-[10px] text-gray-500 leading-tight">{level.problems}</p>
        <p className="text-[10px] text-gray-600">{level.success}</p>
        <button
            className={`mt-auto w-full py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${BTN_COLORS[level.btn]}`}
            aria-label={`Practice ${level.label} SQL problems`}
        >
            Practice Now
        </button>
    </div>
);

const PracticeSQL = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <div>
                <h2 className="text-sm font-bold text-white">Practice SQL</h2>
                <p className="text-[10px] text-gray-600 mt-0.5">Solve SQL queries by difficulty level and improve your ranking.</p>
            </div>
            <Link to="/sql-arena/problems" className="text-xs text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
                View All Problems →
            </Link>
        </div>

        <div className="grid grid-cols-[auto_1fr_1fr_1fr_1fr] gap-3 items-start">
            <div className="w-44">
                <SQLCodeSnippet />
            </div>
            {DIFFICULTY_LEVELS.map((level) => (
                <DifficultyCard key={level.id} level={level} />
            ))}
        </div>
    </Card>
);

export default PracticeSQL;
