import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { HOW_TO_EARN } from '../services/coinsWalletData';
import { FaChevronRight } from 'react-icons/fa';

const EarnRow = ({ item }) => (
    <div className="flex items-center gap-3 py-2.5 border-b border-dark-700/40 last:border-0">
        {/* Icon */}
        <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.iconBg} flex items-center justify-center text-base flex-shrink-0`}
            role="img"
            aria-label={item.title}
        >
            {item.icon}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-200 leading-tight">{item.title}</p>
            <p className="text-[10px] text-gray-600 mt-0.5">{item.desc}</p>
        </div>

        {/* Reward */}
        <div className="flex items-center gap-1 flex-shrink-0">
            <span className="text-sm text-amber-400" aria-hidden="true">🪙</span>
            <span className="text-xs font-bold text-amber-400">{item.reward}</span>
        </div>
    </div>
);

const HowToEarnCoins = () => (
    <Card className="flex flex-col h-full">
        <h2 className="text-sm font-bold text-white mb-3">How to Earn Coins</h2>
        <div className="flex-1">
            {HOW_TO_EARN.map((item) => (
                <EarnRow key={item.id} item={item} />
            ))}
        </div>
        <Link
            to="/missions"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors mt-3"
        >
            View All Ways to Earn <FaChevronRight className="w-2.5 h-2.5" />
        </Link>
    </Card>
);

export default HowToEarnCoins;
