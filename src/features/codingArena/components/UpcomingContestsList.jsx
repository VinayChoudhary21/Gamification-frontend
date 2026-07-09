import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { UPCOMING_CONTESTS } from '../services/codingArenaData';
import { FaCalendarAlt, FaTrophy, FaStar, FaChevronRight } from 'react-icons/fa';

const getContestIcon = (iconName) => {
    switch (iconName) {
        case 'calendar':
            return <FaCalendarAlt className="w-4 h-4 text-sky-400" />;
        case 'trophy':
            return <FaTrophy className="w-4 h-4 text-amber-400" />;
        case 'star':
            return <FaStar className="w-4 h-4 text-purple-400" />;
        default:
            return <FaCalendarAlt className="w-4 h-4 text-gray-400" />;
    }
};

const UpcomingContestsList = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Upcoming Contests</h2>
                <a href="#contests" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All
                </a>
            </div>

            {/* List */}
            <div className="space-y-3">
                {UPCOMING_CONTESTS.map((contest) => (
                    <div
                        key={contest.id}
                        className="flex items-start justify-between gap-3 p-3 bg-dark-900/40 border border-dark-700/50 rounded-xl hover:border-primary-500/20 transition-all duration-200 cursor-pointer group"
                    >
                        <div className="flex items-start gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-dark-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                                {getContestIcon(contest.icon)}
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-xs font-bold text-white group-hover:text-primary-400 transition-colors truncate">
                                    {contest.title}
                                </h3>
                                <p className="text-[10px] text-gray-500 truncate mt-0.5">{contest.subtext}</p>
                                <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-400 font-semibold">
                                    <span className="text-primary-400">{contest.date}</span>
                                    <span className="text-gray-600">•</span>
                                    <span>{contest.time}</span>
                                </div>
                            </div>
                        </div>
                        <FaChevronRight className="w-2.5 h-2.5 text-gray-600 group-hover:text-gray-400 transition-colors mt-2" />
                    </div>
                ))}
            </div>

            {/* Explore Button */}
            <Button variant="primary" size="sm" className="w-full font-bold shadow-md shadow-primary-500/10">
                Explore Contests
            </Button>
        </Card>
    );
};

export default UpcomingContestsList;
