import Card from '../../../components/ui/Card/Card';
import {
    LEVEL_TIERS,
    BENEFITS_COMPARISON,
    BADGE_COLORS,
} from '../services/xpLevelData';

/* Mini hex badge for profile badge row */
const MiniBadge = ({ colorKey }) => {
    const badge = BADGE_COLORS[colorKey];
    if (!badge) return <span className="text-gray-600 text-xs">—</span>;
    return (
        <div
            className="w-7 h-7 flex items-center justify-center mx-auto"
            style={{
                clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                background: `linear-gradient(135deg, ${badge.gradient[0]}, ${badge.gradient[1]})`,
            }}
            aria-label={`Level ${badge.level} badge`}
        >
            <span className="text-white font-extrabold text-[10px]">{badge.level}</span>
        </div>
    );
};

/* Column header for each tier */
const TierHeader = ({ tier, isHighlighted }) => (
    <th
        className={`
      px-3 py-3 text-center align-bottom min-w-[110px]
      ${isHighlighted
                ? 'bg-primary-500/10 border-x border-primary-500/30'
                : ''
            }
    `}
    >
        <div className="flex flex-col items-center gap-1.5">
            <div
                className="w-9 h-9 flex items-center justify-center mx-auto"
                style={{
                    clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                    background: `linear-gradient(135deg, ${tier.gradient[0]}, ${tier.gradient[1]})`,
                }}
                aria-hidden="true"
            >
                <span className="text-white font-extrabold text-sm">{tier.level}</span>
            </div>
            <span className={`text-xs font-bold leading-tight ${isHighlighted ? tier.textColor : 'text-gray-300'}`}>
                {tier.label}
            </span>
            <span className={`text-[10px] leading-tight ${isHighlighted ? 'text-gray-400' : 'text-gray-600'}`}>
                Level {tier.level}
            </span>
        </div>
    </th>
);

/* Cell value for each benefit × tier intersection */
const BenefitCell = ({ benefit, colIndex }) => {
    const isHighlighted = colIndex === benefit.highlightIndex;
    const isNext = colIndex === benefit.highlightIndex + 1;
    const rawValue = benefit.values[colIndex];

    if (benefit.isBadge) {
        return (
            <td
                className={`px-3 py-3 text-center ${isHighlighted ? 'bg-primary-500/10 border-x border-primary-500/30' : ''
                    }`}
            >
                <MiniBadge colorKey={rawValue} />
            </td>
        );
    }

    const isEmpty = rawValue === '-';
    const colorClass = isEmpty
        ? 'text-gray-700'
        : isHighlighted
            ? benefit.highlightColor || 'text-primary-400'
            : isNext
                ? benefit.nextColor || 'text-amber-400'
                : 'text-gray-400';

    return (
        <td
            className={`px-3 py-3 text-center text-xs font-semibold ${colorClass} ${isHighlighted ? 'bg-primary-500/10 border-x border-primary-500/30' : ''
                }`}
        >
            {rawValue}
        </td>
    );
};

const BenefitsComparisonTable = () => {
    return (
        <Card padding={false}>
            <div className="p-4 border-b border-dark-700/60">
                <h2 className="text-sm font-bold text-white">Level Benefits Comparison</h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-max border-collapse" aria-label="Level benefits comparison">
                    {/* Column headers */}
                    <thead>
                        <tr className="border-b border-dark-700/60">
                            {/* Benefits label column */}
                            <th className="px-4 py-3 text-left align-bottom min-w-[200px]">
                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Benefits
                                </span>
                            </th>

                            {/* Tier columns */}
                            {LEVEL_TIERS.map((tier) => (
                                <TierHeader key={tier.id} tier={tier} isHighlighted={tier.isCurrent} />
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-dark-700/40">
                        {BENEFITS_COMPARISON.map((benefit) => (
                            <tr
                                key={benefit.key}
                                className="hover:bg-dark-700/20 transition-colors"
                            >
                                {/* Benefit name + icon */}
                                <td className="px-4 py-3">
                                    <div className="flex items-start gap-2">
                                        <span className="text-base flex-shrink-0 mt-0.5" aria-hidden="true">
                                            {benefit.icon}
                                        </span>
                                        <div>
                                            <p className="text-xs font-semibold text-gray-200 leading-tight">
                                                {benefit.label}
                                            </p>
                                            <p className="text-[10px] text-gray-600 mt-0.5 leading-tight">
                                                {benefit.sublabel}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                {/* Values for each tier */}
                                {LEVEL_TIERS.map((tier, colIndex) => (
                                    <BenefitCell
                                        key={tier.id}
                                        benefit={benefit}
                                        colIndex={colIndex}
                                    />
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default BenefitsComparisonTable;
