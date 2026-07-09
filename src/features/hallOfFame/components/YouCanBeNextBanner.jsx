import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { BOTTOM_PATHWAY } from '../services/hallOfFameData';
import { FaBookOpen, FaCode, FaTrophy, FaAward, FaHeart, FaStar } from 'react-icons/fa';

const STEP_ICONS = {
    learn: <FaBookOpen className="w-3.5 h-3.5" />,
    practice: <FaCode className="w-3.5 h-3.5" />,
    compete: <FaTrophy className="w-3.5 h-3.5" />,
    achieve: <FaAward className="w-3.5 h-3.5" />,
    inspire: <FaHeart className="w-3.5 h-3.5" />,
};

const YouCanBeNextBanner = () => {
    return (
        <Card className="p-4 border border-primary-500/20 bg-gradient-to-r from-primary-950/20 via-indigo-950/15 to-transparent flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
            {/* Left CTA Area */}
            <div className="flex items-start gap-3.5 w-full xl:w-[320px] flex-shrink-0">
                {/* Star logo */}
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-400">
                    <FaStar className="w-4 h-4" />
                </div>
                <div className="space-y-2.5">
                    <div>
                        <h4 className="text-xs font-bold text-white leading-tight">You can be next!</h4>
                        <p className="text-[10px] text-gray-500 font-semibold leading-tight mt-0.5">
                            Keep learning, keep practicing and your name could be here soon!
                        </p>
                    </div>
                    <Button variant="primary" size="xs" className="font-bold text-[9px] py-1.5 px-4 shadow-sm shadow-primary-500/10 w-fit">
                        Start Your Journey
                    </Button>
                </div>
            </div>

            {/* Right Horizontal Steps deck */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 flex-1 w-full min-w-0">
                {BOTTOM_PATHWAY.map((item) => {
                    const icon = STEP_ICONS[item.id] || <FaBookOpen className="w-3.5 h-3.5" />;

                    return (
                        <div key={item.id} className="flex items-start gap-2.5 p-3 bg-dark-900/40 border border-dark-750 rounded-xl">
                            <div className={`w-7 h-7 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0 ${item.color}`}>
                                {icon}
                            </div>
                            <div className="min-w-0">
                                <h5 className="text-[10.5px] font-extrabold text-white leading-tight truncate">{item.title}</h5>
                                <p className="text-[8.5px] text-gray-500 font-bold truncate mt-0.5 leading-none">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default YouCanBeNextBanner;
export { STEP_ICONS };
