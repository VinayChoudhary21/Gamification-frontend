import Card from '../../../components/ui/Card/Card';
import { ASK_ABOUT_ITEMS } from '../services/aiCoachData';
import { FaChevronRight } from 'react-icons/fa';

const AskAboutPanel = () => (
    <Card>
        <h2 className="text-sm font-bold text-white mb-3">Ask AI Coach about</h2>
        <div className="space-y-1">
            {ASK_ABOUT_ITEMS.map((item) => (
                <button
                    key={item.id}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-dark-700/50 transition-colors group text-left"
                    aria-label={item.title}
                >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.iconBg} flex items-center justify-center text-sm flex-shrink-0`}
                        aria-hidden="true">
                        {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-200 group-hover:text-white transition-colors leading-tight">
                            {item.title}
                        </p>
                        <p className="text-[10px] text-gray-600 leading-tight">{item.desc}</p>
                    </div>
                    <FaChevronRight className="w-2.5 h-2.5 text-gray-700 group-hover:text-gray-400 transition-colors flex-shrink-0" />
                </button>
            ))}
        </div>
    </Card>
);

export default AskAboutPanel;
