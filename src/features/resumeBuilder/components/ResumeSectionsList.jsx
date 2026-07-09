import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { RESUME_SECTIONS } from '../services/resumeBuilderData';
import { FaUserAlt, FaGraduationCap, FaBriefcase, FaCode, FaFolder, FaAward, FaCheckCircle, FaChevronRight } from 'react-icons/fa';

const SECTION_ICONS = {
    personal: <FaUserAlt className="w-4 h-4 text-purple-400" />,
    education: <FaGraduationCap className="w-4 h-4 text-sky-400" />,
    experience: <FaBriefcase className="w-4 h-4 text-amber-400" />,
    skills: <FaCode className="w-4 h-4 text-emerald-400" />,
    projects: <FaFolder className="w-4 h-4 text-rose-400" />,
    achievements: <FaAward className="w-4 h-4 text-indigo-400" />,
};

const ResumeSectionsList = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header with Scorecard Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-dark-700/40 pb-3">
                <div>
                    <h2 className="text-sm font-bold text-white">Resume Sections</h2>
                    <p className="text-[10px] text-gray-500 font-medium">Complete all sections to improve your resume score.</p>
                </div>

                {/* Score bar */}
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <span className="text-xs text-gray-400 font-bold whitespace-nowrap">Resume Score: 78%</span>
                    <div className="w-28 sm:w-36 flex-shrink-0">
                        <ProgressBar value={78} color="success" size="xs" />
                    </div>
                </div>
            </div>

            {/* List */}
            <div className="divide-y divide-dark-700/35">
                {RESUME_SECTIONS.map((sec) => {
                    const isCompleted = sec.status === 'Completed';

                    return (
                        <div
                            key={sec.id}
                            className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0 hover:bg-dark-900/10 rounded-xl px-1.5 transition-colors cursor-pointer group"
                        >
                            <div className="flex items-start gap-3 min-w-0">
                                {/* Section icon circle wrapper */}
                                <div className="w-8 h-8 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    {SECTION_ICONS[sec.id]}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="text-xs font-bold text-white group-hover:text-primary-400 transition-colors truncate">
                                        {sec.title}
                                    </h3>
                                    <p className="text-[10px] text-gray-500 font-medium truncate mt-0.5 leading-tight">
                                        {sec.description}
                                    </p>
                                </div>
                            </div>

                            {/* Status label / Checkmark / Chevron */}
                            <div className="flex items-center gap-1.5 flex-shrink-0 text-xs">
                                {isCompleted ? (
                                    <div className="flex items-center gap-1 text-emerald-400 font-bold">
                                        <span className="text-[10px]">Completed</span>
                                        <FaCheckCircle className="w-3.5 h-3.5" />
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                                        <span className="text-[10px]">{sec.status}</span>
                                        <FaChevronRight className="w-3 h-3 text-gray-600 group-hover:text-gray-400 transition-all ml-0.5" />
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default ResumeSectionsList;
