import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { QUICK_TIPS } from '../services/aiCoachData';

const QuickTipsPanel = () => {
    const [active, setActive] = useState(0);
    const tip = QUICK_TIPS[active];

    return (
        <Card>
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-white">Quick Tips from AI Coach</h2>
                <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
            </div>

            {/* Tip content */}
            <div className="flex items-start gap-3 min-h-[56px]">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-lg flex-shrink-0">
                    {tip.icon}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{tip.tip}</p>
            </div>

            {/* Pagination dots */}
            <div className="flex items-center gap-1.5 mt-3 justify-center">
                {QUICK_TIPS.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setActive(i)}
                        aria-label={`Tip ${i + 1}`}
                        className={`rounded-full transition-all duration-200 ${i === active
                                ? 'w-4 h-2 bg-primary-500'
                                : 'w-2 h-2 bg-dark-600 hover:bg-dark-500'
                            }`}
                    />
                ))}
            </div>
        </Card>
    );
};

export default QuickTipsPanel;
