import Button from '../../../components/ui/Button/Button';
import WalletStatsRow from '../components/WalletStatsRow';
import HowToEarnCoins from '../components/HowToEarnCoins';
import QuickActionsCard from '../components/QuickActionsCard';
import FeaturedRewards from '../components/FeaturedRewards';
import RecentTransactions from '../components/RecentTransactions';
import SaveMoreBanner from '../components/SaveMoreBanner';
import { FaCoins } from 'react-icons/fa';

const CoinsWallet = () => (
    <div className="space-y-5 max-w-[1600px]">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
                <h1 className="text-lg font-extrabold text-white">My Coins Wallet</h1>
                <p className="text-sm text-gray-500 mt-0.5">Your coins, your rewards. Earn, save and redeem!</p>
            </div>
            <Button
                variant="primary"
                size="md"
                leftIcon={<FaCoins className="w-3.5 h-3.5" />}
            >
                Buy Coins
            </Button>
        </div>

        {/* ── Row 1: 5 stat cards ── */}
        <WalletStatsRow />

        {/* ── Row 2: How to Earn | Quick Actions | Featured Rewards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <HowToEarnCoins />
            <QuickActionsCard />
            <FeaturedRewards />
        </div>

        {/* ── Row 3: Recent Transactions table ── */}
        <RecentTransactions />

        {/* ── Row 4: Save More banner ── */}
        <SaveMoreBanner />

    </div>
);

export default CoinsWallet;
