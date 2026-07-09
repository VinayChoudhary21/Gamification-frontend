import Card from '../../../components/ui/Card/Card';
import Badge from '../../../components/ui/Badge/Badge';
import { UPCOMING_INTERVIEWS } from '../services/placementsData';
import { CompanyLogo } from './LatestJobOpportunities';
import { FaChevronRight } from 'react-icons/fa';

const UpcomingInterviewsList = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Upcoming Interviews</h2>
                <a href="#interviews" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All
                </a>
            </div>

            {/* List */}
            <div className="space-y-3">
                {UPCOMING_INTERVIEWS.map((intv) => (
                    <div
                        key={intv.id}
                        className="flex items-center justify-between gap-3 p-3 bg-dark-900/40 border border-dark-700/50 rounded-xl hover:border-primary-500/20 transition-all duration-200 cursor-pointer group"
                    >
                        <div className="flex items-start gap-3 min-w-0">
                            {/* Company logo card */}
                            <CompanyLogo name={intv.company} />
                            <div className="min-w-0">
                                <h3 className="text-xs font-bold text-white group-hover:text-primary-400 transition-colors truncate">
                                    {intv.company}
                                </h3>
                                <p className="text-[9px] text-gray-500 font-semibold truncate mt-0.5">{intv.type}</p>
                                <p className="text-[9px] text-gray-400 font-medium mt-1">{intv.date}</p>
                            </div>
                        </div>

                        {/* Status badge & chevron arrow */}
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                            <Badge variant="success" size="xs" className="font-bold py-0.5 px-1.5">
                                {intv.status}
                            </Badge>
                            <FaChevronRight className="w-2 h-2 text-gray-600 group-hover:text-gray-400 transition-colors" />
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default UpcomingInterviewsList;
