import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button/Button';

const SaveMoreBanner = () => (
    <div className="bg-gradient-to-r from-primary-900/50 via-dark-800 to-dark-800 border border-primary-500/30 rounded-2xl p-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center flex-shrink-0 text-2xl">
                🐷
            </div>
            <div>
                <p className="text-sm font-bold text-white">Save More, Earn More!</p>
                <p className="text-xs text-gray-400 leading-relaxed mt-0.5">
                    Complete more activities to earn coins and unlock exciting rewards.
                </p>
            </div>
        </div>
        <Link to="/missions">
            <Button variant="primary" size="md">
                Explore Missions
            </Button>
        </Link>
    </div>
);

export default SaveMoreBanner;
