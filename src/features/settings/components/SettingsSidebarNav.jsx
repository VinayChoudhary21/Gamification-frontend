import Card from '../../../components/ui/Card/Card';
import { SETTINGS_NAV_ITEMS } from '../services/settingsData';
import {
    FaUser,
    FaShieldAlt,
    FaBell,
    FaPalette,
    FaLock,
    FaGlobe,
    FaLink,
    FaCreditCard,
    FaQuestionCircle,
    FaSignOutAlt,
} from 'react-icons/fa';

const NAV_ICONS = {
    profile: FaUser,
    security: FaShieldAlt,
    notifications: FaBell,
    appearance: FaPalette,
    privacy: FaLock,
    language: FaGlobe,
    accounts: FaLink,
    billing: FaCreditCard,
    help: FaQuestionCircle,
    logout: FaSignOutAlt,
};

const SettingsSidebarNav = ({ activeTab, onTabChange }) => {
    return (
        <Card className="p-3">
            <div className="flex flex-col gap-1.5">
                {SETTINGS_NAV_ITEMS.map((item) => {
                    const isSelected = item.id === activeTab;
                    const IconComponent = NAV_ICONS[item.iconType] || FaUser;

                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl text-left transition-all duration-150 w-full group
                                ${isSelected
                                    ? 'bg-primary-500/10 border-l-4 border-primary-500 text-white font-bold'
                                    : item.isDanger
                                        ? 'hover:bg-rose-500/10 text-gray-400 hover:text-rose-400 border-l-4 border-transparent'
                                        : 'hover:bg-dark-900/40 text-gray-400 hover:text-white border-l-4 border-transparent'
                                }`}
                        >
                            {/* Icon */}
                            <IconComponent
                                className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 transition-colors
                                    ${isSelected
                                        ? 'text-primary-400'
                                        : item.isDanger
                                            ? 'text-rose-500/60 group-hover:text-rose-400'
                                            : 'text-gray-500 group-hover:text-gray-300'
                                    }`}
                            />

                            {/* Labels */}
                            <div className="min-w-0">
                                <h4 className={`text-xs font-bold leading-none ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                                    {item.label}
                                </h4>
                                <p className="text-[9px] text-gray-500 font-semibold leading-none mt-1 truncate">
                                    {item.description}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>
        </Card>
    );
};

export default SettingsSidebarNav;
