import Card from '../../../components/ui/Card/Card';
import { ANNOUNCEMENTS } from '../services/placementsData';
import { CompanyLogo } from './LatestJobOpportunities';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const PlacementDrives = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-bold text-white">Placement Drive & Announcements</h3>
                </div>
                <a href="#drives" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All
                </a>
            </div>

            {/* Announcements list cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {ANNOUNCEMENTS.map((ann) => (
                    <div
                        key={ann.id}
                        className="flex flex-col justify-between p-3.5 bg-dark-900/40 border border-dark-700/50 rounded-xl hover:border-dark-600 hover:bg-dark-900/60 transition-all duration-200 cursor-pointer h-full gap-4"
                    >
                        {/* Company logo and title */}
                        <div className="flex items-start gap-3">
                            <CompanyLogo name={ann.company} />
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-white leading-tight truncate">
                                    {ann.title}
                                </h4>
                                <p className="text-[10px] text-gray-500 font-medium leading-tight mt-1">
                                    {ann.description}
                                </p>
                            </div>
                        </div>

                        {/* Deadline row */}
                        <div className="text-[9px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg w-fit">
                            {ann.deadline}
                        </div>
                    </div>
                ))}
            </div>

            {/* Slider navigation arrows */}
            <div className="flex justify-end gap-1.5 pt-1">
                <button
                    aria-label="Previous drive"
                    className="w-7 h-7 bg-dark-900/60 border border-dark-700/60 hover:border-dark-600 rounded-lg flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                >
                    <FaChevronLeft className="w-2.5 h-2.5" />
                </button>
                <button
                    aria-label="Next drive"
                    className="w-7 h-7 bg-dark-900/60 border border-dark-700/60 hover:border-dark-600 rounded-lg flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                >
                    <FaChevronRight className="w-2.5 h-2.5" />
                </button>
            </div>
        </Card>
    );
};

export default PlacementDrives;
