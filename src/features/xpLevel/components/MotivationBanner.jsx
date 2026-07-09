import { FaStar } from 'react-icons/fa';

const MotivationBanner = () => (
    <div className="bg-indigo-50/60 border border-indigo-100/80 rounded-xl px-5 py-3.5 flex items-center justify-center gap-3 shadow-sm">
        <FaStar className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 animate-pulse" aria-hidden="true" />
        <p className="text-[11px] text-indigo-600 font-black tracking-wide text-center">
            The more you learn and practice, the more XP you earn. Keep going to reach the top!
        </p>
        <FaStar className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 animate-pulse" aria-hidden="true" />
    </div>
);

export default MotivationBanner;
