import { PERSONALIZED_CARDS } from '../services/aiCoachData';

const BTN_COLORS = {
    primary: 'gradient-primary text-white',
    success: 'border border-emerald-500 text-emerald-400 hover:bg-emerald-500/10',
    info: 'border border-sky-500 text-sky-400 hover:bg-sky-500/10',
    warning: 'border border-amber-500 text-amber-400 hover:bg-amber-500/10',
};

const PersonalizedCard = ({ card }) => (
    <div className="bg-dark-900/60 border border-dark-700/40 rounded-2xl p-4 flex flex-col gap-3 hover:border-dark-600 transition-colors">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.iconBg} flex items-center justify-center text-xl flex-shrink-0`}
            role="img" aria-label={card.title}>
            {card.icon}
        </div>
        <div className="flex-1">
            <p className="text-xs font-bold text-white leading-tight mb-1">{card.title}</p>
            <p className="text-[11px] text-gray-500 leading-relaxed">{card.desc}</p>
        </div>
        <button
            className={`w-full py-2 rounded-xl text-xs font-bold transition-all duration-200 ${BTN_COLORS[card.ctaColor]}`}
            aria-label={`${card.cta} - ${card.title}`}
        >
            {card.cta}
        </button>
    </div>
);

const PersonalizedCards = () => (
    <div>
        <div className="mb-3">
            <h2 className="text-sm font-bold text-white">Personalized for You</h2>
            <p className="text-[10px] text-gray-600 mt-0.5">Based on your learning activity and goals</p>
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            {PERSONALIZED_CARDS.map((card) => (
                <PersonalizedCard key={card.id} card={card} />
            ))}
        </div>
    </div>
);

export default PersonalizedCards;
