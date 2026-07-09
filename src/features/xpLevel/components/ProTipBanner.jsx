import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button/Button';
import { FaLightbulb, FaChevronRight } from 'react-icons/fa';

const ProTipBanner = () => (
    <div className="flex items-center justify-between gap-4 flex-wrap bg-gradient-to-r from-primary-900/50 via-dark-800 to-dark-800 border border-primary-500/30 rounded-2xl px-5 py-4">
        {/* Icon + text */}
        <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                <FaLightbulb className="w-5 h-5 text-amber-400" aria-hidden="true" />
            </div>
            <div className="min-w-0">
                <span className="text-sm font-bold text-white">Pro Tip &nbsp;</span>
                <span className="text-sm text-gray-400">
                    Complete your daily missions and maintain your streak to earn bonus XP and climb the leaderboard faster!
                </span>
            </div>
        </div>

        {/* CTA */}
        <Link to="/missions">
            <Button variant="primary" size="md" rightIcon={<FaChevronRight className="w-3 h-3" />}>
                Go to Daily Missions
            </Button>
        </Link>
    </div>
);

export default ProTipBanner;
