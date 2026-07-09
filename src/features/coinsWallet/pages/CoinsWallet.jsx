import Button from '../../../components/ui/Button/Button';
import WalletStatsRow from '../components/WalletStatsRow';
import HowToEarnCoins from '../components/HowToEarnCoins';
import QuickActionsCard from '../components/QuickActionsCard';
import FeaturedRewards from '../components/FeaturedRewards';
import RecentTransactions from '../components/RecentTransactions';
import { HiOutlineShoppingCart } from 'react-icons/hi';

const CoinsWallet = () => (
    <div className="space-y-5 max-w-[1600px]">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
                <h1 className="text-xl font-extrabold text-[#1D1D42]">My Coins Wallet</h1>
                <p className="text-sm text-gray-400 mt-1">Your coins, your rewards. Earn, save and redeem!</p>
            </div>
            <Button
                variant="primary"
                size="md"
                leftIcon={<HiOutlineShoppingCart className="w-4 h-4 text-white" style={{ color: '#fff' }} />}
                className="rounded-xl px-6 font-bold text-white"
                style={{ color: '#fff' }}
            >
                <span className="text-white" style={{ color: '#ffffff' }}>Buy Coins</span>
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

    </div>
);

export default CoinsWallet;
