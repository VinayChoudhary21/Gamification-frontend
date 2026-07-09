import Card from '../../../components/ui/Card/Card';
import { SETTINGS_SHORTCUTS } from '../services/settingsData';
import { FaShieldAlt, FaBell, FaPalette, FaLock, FaGlobe } from 'react-icons/fa';

const StatIcon = ({ type }) => {
    const ICON_MAP = {
        security: <FaShieldAlt className="w-4 h-4" />,
        notifications: <FaBell className="w-4 h-4" />,
        appearance: <FaPalette className="w-4 h-4" />,
        privacy: <FaLock className="w-4 h-4" />,
        language: <FaGlobe className="w-4 h-4" />,
    };

    return ICON_MAP[type] || <FaShieldAlt className="w-4 h-4" />;
};

const SettingsOverviewRow = () => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {SETTINGS_SHORTCUTS.map((item) => (
                <Card key={item.id} className="p-3.5 hover:scale-[1.02] transition-transform duration-200 cursor-pointer">
                    <div className="flex items-start gap-2.5">
                        {/* Icon Container */}
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.iconBg} flex items-center justify-center flex-shrink-0`}>
                            <StatIcon type={item.iconType} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h3 className="text-xs font-bold text-white leading-tight truncate">{item.label}</h3>
                            <p className="text-[10px] text-gray-500 font-semibold truncate mt-0.5">{item.description}</p>
                            <span className="text-[9px] font-bold text-primary-400 hover:text-primary-300 transition-colors mt-2 block w-fit">
                                Manage →
                            </span>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default SettingsOverviewRow;
