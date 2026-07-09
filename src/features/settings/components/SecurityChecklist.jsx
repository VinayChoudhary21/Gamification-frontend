import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { SECURITY_ITEMS } from '../services/settingsData';
import { FaKey, FaShieldAlt, FaDesktop, FaHistory } from 'react-icons/fa';

const SECURITY_ICONS = {
    pwd: <FaKey className="w-3.5 h-3.5 text-purple-400" />,
    '2fa': <FaShieldAlt className="w-3.5 h-3.5 text-emerald-400" />,
    sessions: <FaDesktop className="w-3.5 h-3.5 text-amber-400" />,
    history: <FaHistory className="w-3.5 h-3.5 text-sky-400" />,
};

const SecurityChecklist = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div>
                <h3 className="text-sm font-bold text-white">Account Security</h3>
                <p className="text-[10px] text-gray-500 font-medium">Keep your account safe and secure.</p>
            </div>

            {/* List */}
            <div className="space-y-3.5">
                {SECURITY_ITEMS.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 p-3 bg-dark-900/40 border border-dark-700/50 rounded-xl hover:border-dark-600 transition-all duration-200"
                    >
                        <div className="flex items-start gap-2.5 min-w-0">
                            {/* Icon container */}
                            <div className="w-7 h-7 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0 mt-0.5">
                                {SECURITY_ICONS[item.id]}
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-white truncate">{item.label}</h4>
                                <p className="text-[9px] text-gray-500 font-semibold truncate leading-tight mt-0.5">
                                    {item.status}
                                </p>
                            </div>
                        </div>

                        {/* Action button */}
                        <Button variant="outline" size="xs" className="px-3.5 py-1.5 font-bold border-dark-600 hover:border-dark-500 text-gray-400 hover:text-white rounded-lg flex-shrink-0 text-[10px]">
                            {item.buttonText}
                        </Button>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default SecurityChecklist;
