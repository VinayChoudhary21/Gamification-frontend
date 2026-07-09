import Card from '../../../components/ui/Card/Card';
import { INTERVIEW_STATS } from '../services/mockInterviewsData';
import { FaArrowUp } from 'react-icons/fa';

const InterviewStatsRow = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {INTERVIEW_STATS.map((stat) => (
            <Card key={stat.label} className="min-w-0">
                <div className="flex items-center gap-3">
                    <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-xl flex-shrink-0 shadow-md`}
                        role="img" aria-label={stat.label}
                    >
                        {stat.icon}
                    </div>
                    <div className="min-w-0">
                        <p className="text-lg font-extrabold text-white leading-tight">{stat.value}</p>
                        <p className="text-[10px] font-semibold text-gray-400 leading-tight">{stat.label}</p>
                        {stat.positive ? (
                            <div className="flex items-center gap-1 mt-0.5">
                                <FaArrowUp className="w-2 h-2 text-emerald-400 flex-shrink-0" />
                                <p className="text-[10px] text-emerald-400 font-semibold leading-tight">
                                    {stat.change || stat.sublabel}
                                </p>
                            </div>
                        ) : (
                            <p className="text-[10px] text-gray-600 mt-0.5 leading-tight">{stat.sublabel}</p>
                        )}
                    </div>
                </div>
            </Card>
        ))}
    </div>
);

export default InterviewStatsRow;
