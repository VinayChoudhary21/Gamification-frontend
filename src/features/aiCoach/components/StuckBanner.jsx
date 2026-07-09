import Button from '../../../components/ui/Button/Button';
import { FaCode } from 'react-icons/fa';

const StuckBanner = () => (
    <div className="flex items-center justify-between gap-4 flex-wrap bg-gradient-to-r from-primary-900/50 via-dark-800 to-dark-800 border border-primary-500/30 rounded-2xl px-5 py-4">
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center text-2xl flex-shrink-0 glow-primary">
                🔧
            </div>
            <div>
                <p className="text-sm font-bold text-white leading-tight">Stuck on a problem?</p>
                <p className="text-xs text-gray-400 mt-0.5">Share your code or question and I'll help you debug and understand it.</p>
            </div>
        </div>
        <Button variant="primary" size="md" leftIcon={<FaCode className="w-3.5 h-3.5" />}>
            Open Debug Assistant
        </Button>
    </div>
);

export default StuckBanner;
