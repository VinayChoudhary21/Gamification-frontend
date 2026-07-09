import Card from '../../../components/ui/Card/Card';
import { XP_LEVELS_CONCEPTS } from '../services/xpLevelData';

const BADGE_STYLES = {
    info: 'bg-sky-500/20 border border-sky-500/40 text-sky-400',
    success: 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400',
    warning: 'bg-amber-500/20 border border-amber-500/40 text-amber-400',
    primary: 'bg-primary-500/20 border border-primary-500/40 text-primary-400',
};

const ConceptCard = ({ concept }) => {
    const isXP = concept.icon === 'XP';

    return (
        <div className="flex items-start gap-4 p-4 bg-dark-900/40 rounded-2xl border border-dark-700/40 hover:border-dark-600/60 transition-colors">
            {/* Icon */}
            <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${concept.iconBg} flex items-center justify-center flex-shrink-0 shadow-md`}
                role="img"
                aria-label={concept.title}
            >
                {isXP ? (
                    <span className="text-white font-extrabold text-base">XP</span>
                ) : (
                    <span className="text-xl">{concept.icon}</span>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white mb-1">{concept.title}</p>
                <p className="text-xs text-gray-400 leading-relaxed mb-3">{concept.description}</p>

                {/* Callout badge */}
                <div className={`inline-flex flex-col px-3 py-2 rounded-xl text-xs font-semibold ${BADGE_STYLES[concept.badge.variant]}`}>
                    <span className="font-bold mb-0.5">{concept.badge.label}</span>
                    <span className="font-normal text-[11px] opacity-80">{concept.badge.text}</span>
                </div>
            </div>
        </div>
    );
};

const XPConceptsGrid = () => (
    <Card>
        <h2 className="text-sm font-bold text-white mb-4">How XP &amp; Levels Work</h2>
        <div className="space-y-3">
            {XP_LEVELS_CONCEPTS.map((concept) => (
                <ConceptCard key={concept.id} concept={concept} />
            ))}
        </div>
    </Card>
);

export default XPConceptsGrid;
