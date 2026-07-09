import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { CURRENT_LEVEL_BENEFITS, NEXT_LEVEL_BENEFITS } from '../services/xpLevelData';
import { ShieldBadge } from './XPSummaryCards';
import { FaStar, FaGem, FaShieldAlt, FaCrown, FaUserCircle, FaHeadphones, FaAward } from 'react-icons/fa';

const getBenefitIcon = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('xp bonus')) return { icon: FaStar, color: 'text-amber-400' };
    if (lower.includes('coins bonus')) return { icon: FaGem, color: 'text-amber-400' };
    if (lower.includes('challenges')) return { icon: FaShieldAlt, color: 'text-indigo-500' };
    if (lower.includes('leaderboard')) return { icon: FaCrown, color: 'text-emerald-500' };
    if (lower.includes('frame')) return { icon: FaUserCircle, color: 'text-slate-400' };
    if (lower.includes('support')) return { icon: FaHeadphones, color: 'text-slate-400' };
    if (lower.includes('badge')) return { icon: FaAward, color: 'text-slate-400' };
    return { icon: FaStar, color: 'text-indigo-400' };
};

const BenefitItem = ({ text, locked = false }) => {
    const { icon: Icon, color } = getBenefitIcon(text);
    return (
        <div className="flex items-center gap-2 py-0.5">
            <Icon className={`w-3 h-3 ${locked ? 'text-slate-300' : color} flex-shrink-0`} />
            <span className={`text-[11px] font-semibold ${locked ? 'text-slate-400' : 'text-slate-600'}`}>{text}</span>
        </div>
    );
};

const LevelBenefitsPanel = () => {
    return (
        <Card className="border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col justify-between h-full gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Level Benefits</h2>
                <Link to="/xp-level" className="text-[10.5px] font-bold text-[#6C3EF4] hover:underline transition-colors">
                    View All
                </Link>
            </div>

            {/* Current Level Box */}
            <div className="bg-slate-50/60 rounded-xl p-3.5 border border-slate-100 relative overflow-hidden">
                {/* Sparkle details on the far right */}
                <div className="absolute right-3 top-3 text-indigo-400 opacity-65 text-sm select-none">
                    ✨
                </div>
                
                <div className="flex items-start gap-4">
                    <ShieldBadge level={24} color="purple" />
                    
                    <div className="flex-1 min-w-0">
                        <h3 className="text-xs font-black text-slate-800 leading-tight mb-2">Current Level Benefits</h3>
                        <div className="space-y-1">
                            {CURRENT_LEVEL_BENEFITS.map((b, i) => (
                                <BenefitItem key={i} text={b} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Next Level Box */}
            <div className="bg-slate-50/30 rounded-xl p-3.5 border border-dashed border-slate-200 relative overflow-hidden">
                {/* Confetti decoration on the far right */}
                <div className="absolute right-3 top-3 text-teal-300 opacity-60 text-xs font-bold">
                    ✨
                </div>

                <div className="flex items-start gap-4">
                    <ShieldBadge level={25} color="teal" />
                    
                    <div className="flex-1 min-w-0">
                        <h3 className="text-xs font-black text-slate-800 leading-tight mb-2">Next Level Benefits (Level 25)</h3>
                        <div className="space-y-1">
                            {NEXT_LEVEL_BENEFITS.map((b, i) => (
                                <BenefitItem key={i} text={b} locked />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Button */}
            <Link 
                to="/xp-level"
                className="bg-gradient-to-r from-[#6C3EF4] to-[#7B61FF] hover:opacity-95 text-white py-2.5 rounded-lg w-full font-bold text-xs shadow-md shadow-indigo-600/10 cursor-pointer text-center block transition-opacity"
            >
                View All Level Benefits
            </Link>
        </Card>
    );
};

export default LevelBenefitsPanel;
