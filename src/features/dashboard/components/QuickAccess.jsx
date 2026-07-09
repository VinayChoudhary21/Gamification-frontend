import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { QUICK_ACCESS } from '../services/dashboardData';

const LIGHT_COLORS = {
    'Coding Arena': 'bg-emerald-50 text-emerald-600 border-emerald-100/80 hover:bg-emerald-100/60',
    'SQL Arena': 'bg-sky-50 text-sky-600 border-sky-100/80 hover:bg-sky-100/60',
    'Brain Gym': 'bg-pink-50 text-pink-600 border-pink-100/80 hover:bg-pink-100/60',
    'Aptitude Arena': 'bg-amber-50 text-amber-600 border-amber-100/80 hover:bg-amber-100/60',
    'Debug Hero': 'bg-rose-50 text-rose-600 border-rose-100/80 hover:bg-rose-100/60',
    'AI Coach': 'bg-indigo-50 text-indigo-600 border-indigo-100/80 hover:bg-indigo-100/60',
    'Mock Interview': 'bg-blue-50 text-blue-600 border-blue-100/80 hover:bg-blue-100/60',
    'Resume Builder': 'bg-purple-50 text-purple-600 border-purple-100/80 hover:bg-purple-100/60',
};

const QuickAccessItem = ({ item }) => {
    const bgClass = LIGHT_COLORS[item.label] || 'bg-slate-50 text-slate-600 border-slate-100/80 hover:bg-slate-100/60';

    return (
        <Link
            to={item.to}
            className={`
                flex items-center justify-center gap-2 px-3 py-2 rounded-xl transition-all duration-150 border text-center select-none cursor-pointer
                ${bgClass} hover:-translate-y-0.5 hover:shadow-sm
            `}
            aria-label={item.label}
        >
            <span className="text-sm flex-shrink-0" role="img" aria-hidden="true">{item.icon}</span>
            <span className="text-[10px] font-extrabold truncate">{item.label}</span>
        </Link>
    );
};

const QuickAccess = () => {
    return (
        <Card className="shadow-sm border border-slate-100/80 bg-white p-3.5 flex flex-col gap-3">
            <div className="flex items-center gap-2">
                <h2 className="text-[10px] font-extrabold text-[#1D1D42] uppercase tracking-wider">Quick Access</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                {QUICK_ACCESS.map((item) => (
                    <QuickAccessItem key={item.label} item={item} />
                ))}
            </div>
        </Card>
    );
};

export default QuickAccess;
