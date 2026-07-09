import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { FaUserPlus } from 'react-icons/fa';

const ReferEarnCard = () => {
    return (
        <Card className="relative overflow-hidden p-4 border border-primary-500/20 bg-gradient-to-br from-primary-900/40 via-indigo-950/20 to-transparent flex flex-col justify-between gap-4">
            {/* Header info */}
            <div className="space-y-1 z-10 max-w-[170px]">
                <h4 className="text-xs font-extrabold text-white leading-tight">Refer & Earn More!</h4>
                <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
                    Invite friends and earn extra coins to unlock more rewards.
                </p>
            </div>

            {/* CTA action button */}
            <div className="z-10">
                <Button
                    variant="primary"
                    size="xs"
                    leftIcon={<FaUserPlus className="w-3 h-3" />}
                    className="font-bold text-[10px] py-2 px-3 shadow-md shadow-primary-500/10 w-fit"
                >
                    Invite Now
                </Button>
            </div>

            {/* Corner Illustration SVG */}
            <div className="absolute -right-2 -bottom-2 w-20 h-20 opacity-90 pointer-events-none select-none">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                    {/* Tiny gift box vector */}
                    <rect x="25" y="45" width="50" height="40" rx="4" fill="#7c3aed" />
                    <rect x="20" y="32" width="60" height="13" rx="3" fill="#a78bfa" />
                    {/* Gold Ribbon Vertical */}
                    <rect x="47" y="32" width="6" height="53" fill="#fbbf24" />
                    {/* Gold Ribbon Horizontal */}
                    <rect x="20" y="35" width="60" height="5" fill="#fbbf24" />
                    {/* Bow */}
                    <circle cx="50" cy="32" r="4" fill="#fbbf24" />
                    {/* Coins */}
                    <circle cx="15" cy="75" r="6" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
                    <circle cx="20" cy="85" r="7" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
                </svg>
            </div>
        </Card>
    );
};

export default ReferEarnCard;
