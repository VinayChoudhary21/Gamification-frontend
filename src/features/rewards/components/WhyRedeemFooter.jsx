import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { WHY_REDEEM } from '../services/rewardsData';
import { FaAward, FaBookReader, FaBoxOpen, FaStar } from 'react-icons/fa';

const COLUMN_ICONS = {
    motivated: <FaStar className="w-3.5 h-3.5 text-amber-400" />,
    earn: <FaBookReader className="w-3.5 h-3.5 text-emerald-400" />,
    useful: <FaBoxOpen className="w-3.5 h-3.5 text-sky-400" />,
    real: <FaAward className="w-3.5 h-3.5 text-indigo-400" />,
};

const WhyRedeemFooter = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] 2xl:grid-cols-[1fr_400px] gap-4">
            {/* Left Card - Why redeem rewards? */}
            <Card className="p-4 flex flex-col gap-4">
                <h3 className="text-sm font-bold text-white">Why redeem rewards?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {WHY_REDEEM.map((item) => {
                        const icon = COLUMN_ICONS[item.id] || <FaStar className="w-3.5 h-3.5 text-primary-400" />;

                        return (
                            <div key={item.id} className="flex flex-col gap-2 p-3 bg-dark-900/30 border border-dark-750 rounded-xl">
                                <div className="w-7 h-7 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center w-fit">
                                    {icon}
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-white">{item.title}</h4>
                                    <p className="text-[10px] text-gray-500 font-semibold leading-relaxed mt-1">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Card>

            {/* Right Card - Rewards Help */}
            <Card className="relative overflow-hidden p-4 flex flex-col justify-between gap-4 h-full">
                <div className="space-y-1.5 z-10 max-w-[200px] sm:max-w-[280px]">
                    <h3 className="text-sm font-bold text-white">Rewards Help</h3>
                    <h4 className="text-xs font-bold text-gray-300 mt-2">How does it work?</h4>
                    <p className="text-[10px] text-gray-500 font-semibold leading-relaxed mt-1">
                        Earn coins by completing challenges, missions and daily tasks. Redeem coins to get exciting rewards.
                    </p>
                </div>

                <div className="z-10 mt-2">
                    <Button variant="outline" size="xs" className="py-2 px-5 border-dark-600 hover:border-dark-500 text-gray-300 font-bold text-[10px] w-fit">
                        Learn More
                    </Button>
                </div>

                {/* Corner Illustration SVG */}
                <div className="absolute -right-2 -bottom-2 w-24 h-24 opacity-80 pointer-events-none select-none">
                    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                        <rect x="25" y="45" width="50" height="42" rx="4" fill="#7c3aed" />
                        <rect x="20" y="32" width="60" height="13" rx="3" fill="#a78bfa" />
                        {/* Gold Ribbon Vertical */}
                        <rect x="47" y="32" width="6" height="55" fill="#f59e0b" />
                        {/* Ribbon Horizontal */}
                        <rect x="20" y="36" width="60" height="5" fill="#f59e0b" />
                        <circle cx="50" cy="32" r="4" fill="#fbbf24" />
                        <circle cx="85" cy="80" r="5" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
                        <circle cx="15" cy="85" r="7" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
                    </svg>
                </div>
            </Card>
        </div>
    );
};

export default WhyRedeemFooter;
export { COLUMN_ICONS };
