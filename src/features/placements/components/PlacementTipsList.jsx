import Card from '../../../components/ui/Card/Card';
import { PLACEMENT_TIPS } from '../services/placementsData';
import { FaFileAlt, FaCode, FaUserTie, FaCheckDouble } from 'react-icons/fa';

const TIP_ICONS = [
    { icon: FaFileAlt, color: 'text-emerald-400' },
    { icon: FaCode, color: 'text-sky-400' },
    { icon: FaUserTie, color: 'text-amber-400' },
    { icon: FaCheckDouble, color: 'text-indigo-400' },
];

const PlacementTipsList = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Placement Tips</h2>
                <a href="#tips" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All
                </a>
            </div>

            {/* Tips checklist */}
            <div className="space-y-3.5">
                {PLACEMENT_TIPS.map((tip, idx) => {
                    const tipIconConfig = TIP_ICONS[idx % TIP_ICONS.length];
                    const IconComponent = tipIconConfig.icon;

                    return (
                        <div key={idx} className="flex items-start gap-3">
                            {/* Colorful circular bullet */}
                            <div className="w-7 h-7 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <IconComponent className={`w-3.5 h-3.5 ${tipIconConfig.color}`} />
                            </div>
                            <p className="text-[11px] text-gray-400 font-medium leading-relaxed mt-0.5">
                                {tip}
                            </p>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default PlacementTipsList;
