import { FaStar } from 'react-icons/fa';

const LevelBenefitsFooter = () => (
    <div className="bg-gradient-to-r from-primary-900/40 via-purple-900/30 to-dark-900/40 border border-primary-500/20 rounded-2xl px-5 py-3 flex items-center gap-3">
        <FaStar className="w-4 h-4 text-primary-400 flex-shrink-0" aria-hidden="true" />
        <p className="text-xs text-gray-300 italic">
            The higher your level, the more rewards and exclusive features you unlock. Keep learning and level up!
        </p>
    </div>
);

export default LevelBenefitsFooter;
