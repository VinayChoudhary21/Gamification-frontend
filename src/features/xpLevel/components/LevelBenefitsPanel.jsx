import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { CURRENT_LEVEL_BENEFITS, NEXT_LEVEL_BENEFITS } from '../services/xpLevelData';
import { FaStar, FaLock } from 'react-icons/fa';

const BenefitItem = ({ text, locked = false }) => (
    <div className="flex items-center gap-2 py-1">
        {locked ? (
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
        ) : (
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
        )}
        <span className={`text-[11px] font-semibold ${locked ? 'text-slate-400' : 'text-slate-600'}`}>{text}</span>
    </div>
);

const LevelBenefitsPanel = () => {
    return (
        <Card className="border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col justify-between h-full gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider">Level Benefits</h2>
                <Link to="/xp-level" className="text-[10.5px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                    View All
                </Link>
            </div>

            {/* Current Level */}
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <div className="flex items-center gap-2.5 mb-2.5">
                    <div
                        className="w-9 h-9 flex items-center justify-center flex-shrink-0 shadow-sm"
                        style={{
                            clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                        }}
                    >
                        <span className="text-white font-black text-xs">24</span>
                    </div>
                    <div>
                        <p className="text-xs font-extrabold text-slate-800 leading-tight">Current Level Benefits</p>
                        <div className="flex items-center gap-0.5 mt-0.5">
                            {[...Array(5)].map((_, i) => (
                                <FaStar key={i} className="w-2.5 h-2.5 text-amber-400" />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="space-y-0.5">
                    {CURRENT_LEVEL_BENEFITS.map((b, i) => (
                        <BenefitItem key={i} text={b} />
                    ))}
                </div>
            </div>

            {/* Next Level */}
            <div className="bg-slate-50/50 rounded-xl p-3 border border-dashed border-slate-200">
                <div className="flex items-center gap-2.5 mb-2.5">
                    <div
                        className="w-9 h-9 flex items-center justify-center flex-shrink-0 shadow-sm"
                        style={{
                            clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                        }}
                    >
                        <span className="text-white font-black text-xs">25</span>
                    </div>
                    <div>
                        <p className="text-xs font-extrabold text-slate-800 leading-tight">Next Level Benefits (25)</p>
                        <div className="flex items-center gap-1 mt-0.5">
                            <FaLock className="w-2.5 h-2.5 text-slate-400" />
                            <span className="text-[10px] text-slate-400 font-bold">Unlock at Level 25</span>
                        </div>
                    </div>
                </div>
                <div className="space-y-0.5">
                    {NEXT_LEVEL_BENEFITS.map((b, i) => (
                        <BenefitItem key={i} text={b} locked />
                    ))}
                </div>
            </div>

            {/* CTA */}
            <Button variant="primary" size="sm" className="bg-[#6B3FE7] hover:bg-[#5729d4] text-white text-[11px] font-black py-2 rounded-lg w-full shadow-md shadow-indigo-600/10 transition-colors">
                View All Level Benefits
            </Button>
        </Card>
    );
};

export default LevelBenefitsPanel;
