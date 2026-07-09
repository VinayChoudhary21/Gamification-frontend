import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { INTERVIEW_TYPES } from '../services/mockInterviewsData';

const BTN_STYLES = {
    primary: 'gradient-primary text-white glow-primary',
    info: 'border border-sky-500 text-sky-400 hover:bg-sky-500/10',
    warning: 'border border-amber-500 text-amber-400 hover:bg-amber-500/10',
    success: 'border border-emerald-500 text-emerald-400 hover:bg-emerald-500/10',
    danger: 'border border-rose-500 text-rose-400 hover:bg-rose-500/10',
};

const TypeCard = ({ type }) => (
    <div className="flex-1 min-w-[130px] bg-dark-900/60 border border-dark-700/40 rounded-2xl p-4 flex flex-col items-center text-center gap-3 hover:border-dark-600 transition-colors">
        {/* Icon */}
        <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${type.iconBg} flex items-center justify-center text-2xl shadow-md`}
            role="img" aria-label={type.title}
        >
            {type.icon}
        </div>

        {/* Title + subtitle */}
        <div className="flex-1">
            <p className="text-xs font-bold text-white leading-tight mb-0.5">{type.title}</p>
            <p className="text-[10px] text-gray-600 leading-snug">{type.subtitle}</p>
        </div>

        {/* Popular badge */}
        {type.popular && (
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                Most Popular
            </span>
        )}

        {/* CTA */}
        <button
            className={`w-full py-2 rounded-xl text-xs font-bold transition-all duration-200 ${BTN_STYLES[type.btnColor]}`}
            aria-label={`Start ${type.title}`}
        >
            Start Now
        </button>
    </div>
);

const InterviewTypes = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <div>
                <h2 className="text-sm font-bold text-white">Choose Your Interview Type</h2>
                <p className="text-[10px] text-gray-600 mt-0.5">Select the type of interview you want to practice.</p>
            </div>
            <Link to="/mock-interviews/types" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                View All Interview Types →
            </Link>
        </div>
        <div className="flex gap-3 flex-wrap">
            {INTERVIEW_TYPES.map((type) => <TypeCard key={type.id} type={type} />)}
        </div>
    </Card>
);

export default InterviewTypes;
