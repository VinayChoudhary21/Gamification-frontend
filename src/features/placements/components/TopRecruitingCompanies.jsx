import Card from '../../../components/ui/Card/Card';
import { RECRUITERS } from '../services/placementsData';
import { CompanyLogo } from './LatestJobOpportunities';
import { FaChevronRight } from 'react-icons/fa';

const TopRecruitingCompanies = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Top Recruiting Companies</h2>
                <a href="#companies" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All
                </a>
            </div>

            {/* Recruiter Horizontal List Slider */}
            <div className="relative flex items-center">
                {/* Horizontal flow */}
                <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none w-full pr-8">
                    {RECRUITERS.map((rec) => (
                        <div
                            key={rec.id}
                            className="flex flex-col items-center gap-2 p-3 bg-dark-900/40 border border-dark-700/50 hover:border-dark-600 rounded-xl min-w-[76px] flex-shrink-0 cursor-pointer group"
                        >
                            <CompanyLogo name={rec.label} />
                            <span className="text-[9px] font-bold text-gray-400 group-hover:text-white transition-colors">
                                {rec.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Right Scroll Arrow Overlay */}
                <div className="absolute right-0 top-0 bottom-0 flex items-center justify-center pl-4 bg-gradient-to-l from-dark-900 via-dark-900/80 to-transparent z-10">
                    <button
                        aria-label="Next company"
                        className="w-7 h-7 bg-dark-900 border border-dark-700 hover:border-dark-600 rounded-lg flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                    >
                        <FaChevronRight className="w-2.5 h-2.5" />
                    </button>
                </div>
            </div>
        </Card>
    );
};

export default TopRecruitingCompanies;
