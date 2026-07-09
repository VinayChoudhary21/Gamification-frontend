import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { QUICK_ACTIONS } from '../services/coinsWalletData';
import { FaChevronRight } from 'react-icons/fa';

const ActionRow = ({ item }) => (
    <Link
        to={item.to}
        className="flex items-center gap-3 py-3 px-3 border border-transparent rounded-xl hover:border-dark-600 hover:bg-dark-700/50 transition-all group"
    >
        {/* Icon */}
        <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.iconBg} flex items-center justify-center text-base flex-shrink-0 group-hover:scale-110 transition-transform`}
            role="img"
            aria-label={item.title}
        >
            {item.icon}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-200 leading-tight group-hover:text-white transition-colors">{item.title}</p>
            <p className="text-[10px] text-gray-600 mt-0.5 leading-tight">{item.desc}</p>
        </div>

        {/* Arrow */}
        <FaChevronRight className="w-3 h-3 text-gray-600 group-hover:text-primary-400 transition-colors flex-shrink-0" />
    </Link>
);

const QuickActionsCard = () => (
    <Card className="flex flex-col h-full">
        <h2 className="text-sm font-bold text-white mb-3">Quick Actions</h2>
        <div className="space-y-1">
            {QUICK_ACTIONS.map((item) => (
                <ActionRow key={item.id} item={item} />
            ))}
        </div>
    </Card>
);

export default QuickActionsCard;
