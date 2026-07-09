import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import Button from '../../../components/ui/Button/Button';
import { LATEST_JOBS } from '../services/placementsData';

const CompanyLogo = ({ name }) => {
    // Premium inline SVG company brand rendering
    switch (name.toUpperCase()) {
        case 'TCS':
            return (
                <div className="w-6 h-6 flex items-center justify-center bg-white/5 border border-dark-600/30 rounded p-1">
                    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                        {/* Red, blue and green ribbon styling */}
                        <path d="M10 20 L50 20 C60 20, 60 40, 50 45 L10 45 Z" fill="#1b365d" />
                        <path d="M35 45 L75 45 C85 45, 85 65, 75 70 L35 70 Z" fill="#00a3e0" />
                        <circle cx="20" cy="57" r="10" fill="#e31b23" />
                        <polygon points="75,20 85,20 80,45" fill="#00b050" />
                    </svg>
                </div>
            );
        case 'INFOSYS':
            return (
                <div className="w-6 h-6 flex items-center justify-center bg-white/5 border border-dark-600/30 rounded p-1">
                    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                        {/* Corporate Blue Wordmark representation */}
                        <text x="5" y="65" fill="#007cc3" fontSize="50" fontWeight="bold" fontFamily="sans-serif">Inf</text>
                        <circle cx="80" cy="55" r="12" fill="#007cc3" />
                    </svg>
                </div>
            );
        case 'WIPRO':
            return (
                <div className="w-6 h-6 flex items-center justify-center bg-white/5 border border-dark-600/30 rounded p-1">
                    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                        {/* Dots logo concept */}
                        <circle cx="50" cy="50" r="30" stroke="#a855f7" strokeWidth="6" strokeDasharray="10 10" />
                        <circle cx="50" cy="50" r="18" stroke="#5d72ff" strokeWidth="5" strokeDasharray="5 5" />
                        <circle cx="50" cy="50" r="8" fill="#10b981" />
                    </svg>
                </div>
            );
        case 'DELOITTE':
            return (
                <div className="w-6 h-6 flex items-center justify-center bg-white/5 border border-dark-600/30 rounded p-1">
                    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                        {/* Deloitte bold wordmark representation */}
                        <text x="5" y="70" fill="#ffffff" fontSize="45" fontWeight="bold" fontFamily="sans-serif">D</text>
                        <circle cx="55" cy="65" r="10" fill="#86bc25" />
                    </svg>
                </div>
            );
        case 'CAPGEMINI':
            return (
                <div className="w-6 h-6 flex items-center justify-center bg-white/5 border border-dark-600/30 rounded p-1">
                    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                        {/* Spade brand icon styling */}
                        <path d="M50 15 C30 35, 30 65, 50 85 C70 65, 70 35, 50 15 Z" fill="#0070ad" />
                        <path d="M45 50 C45 60, 50 65, 50 65 C50 65, 55 60, 55 50 C55 40, 50 35, 50 35 C50 35, 45 40, 45 50 Z" fill="#ffffff" />
                    </svg>
                </div>
            );
        default:
            return <div className="w-6 h-6 bg-dark-700/60 rounded" />;
    }
};

const LatestJobOpportunities = () => {
    return (
        <Card className="flex flex-col gap-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Latest Job Opportunities</h2>
                <a href="#jobs" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All Jobs &gt;
                </a>
            </div>

            {/* Table wrapper */}
            <div className="border border-dark-700/40 rounded-xl overflow-hidden bg-dark-900/20">
                <Table>
                    <Table.Head>
                        <Table.Tr className="bg-dark-900/35">
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Job Role</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Company</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Experience</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Location</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Posted On</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3 text-right">Action</Table.Th>
                        </Table.Tr>
                    </Table.Head>
                    <Table.Body>
                        {LATEST_JOBS.map((job) => (
                            <Table.Tr key={job.id} className="border-b border-dark-700/30 text-xs">
                                {/* Role name and sub-role */}
                                <Table.Td className="py-2.5 px-3">
                                    <div className="font-semibold text-white">{job.role}</div>
                                    <div className="text-[10px] text-gray-500 font-medium mt-0.5">{job.subRole}</div>
                                </Table.Td>

                                {/* Company logo & name */}
                                <Table.Td className="py-2.5 px-3">
                                    <div className="flex items-center gap-2">
                                        <CompanyLogo name={job.company} />
                                        <span className="font-bold text-gray-300">{job.company}</span>
                                    </div>
                                </Table.Td>

                                {/* Experience */}
                                <Table.Td className="py-2.5 px-3 font-semibold text-gray-400">{job.experience}</Table.Td>

                                {/* Location */}
                                <Table.Td className="py-2.5 px-3 font-semibold text-gray-400">{job.location}</Table.Td>

                                {/* Posted Date */}
                                <Table.Td className="py-2.5 px-3 text-gray-500 font-medium text-[11px]">{job.postedOn}</Table.Td>

                                {/* CTA Button */}
                                <Table.Td className="py-2.5 px-3 text-right">
                                    <Button variant="outline" size="xs" className="px-3.5 py-1.5 text-[10px] font-bold border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 rounded-lg">
                                        Apply Now
                                    </Button>
                                </Table.Td>
                            </Table.Tr>
                        ))}
                    </Table.Body>
                </Table>
            </div>
        </Card>
    );
};

export default LatestJobOpportunities;
export { CompanyLogo };
