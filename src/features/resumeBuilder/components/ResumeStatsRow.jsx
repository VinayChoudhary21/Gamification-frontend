import Card from '../../../components/ui/Card/Card';
import { RESUME_STATS } from '../services/resumeBuilderData';
import { FaFileAlt, FaEye, FaDownload, FaStar, FaBriefcase } from 'react-icons/fa';

const StatIcon = ({ type, iconBg }) => {
    const ICON_MAP = {
        resumes: <FaFileAlt className="w-5 h-5 text-white" />,
        views: <FaEye className="w-5 h-5 text-white" />,
        downloads: <FaDownload className="w-5 h-5 text-white" />,
        score: <FaStar className="w-5 h-5 text-white" />,
        jobs: <FaBriefcase className="w-5 h-5 text-white" />,
    };

    return (
        <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${iconBg} flex items-center justify-center flex-shrink-0`}
            aria-hidden="true"
        >
            {ICON_MAP[type]}
        </div>
    );
};

const StatCard = ({ icon, iconBg, label, value, subLabel, isPositive, valueColor = 'text-white' }) => (
    <Card className="flex-1 min-w-0">
        <div className="flex items-start gap-3">
            <StatIcon type={icon} iconBg={iconBg} />
            <div className="min-w-0">
                <p className="text-xs text-gray-500 mb-1">{label}</p>
                <p className={`text-xl font-extrabold leading-tight ${valueColor}`}>{value}</p>
                <p className={`text-[10px] font-semibold mt-0.5 ${isPositive ? 'text-emerald-400' : isPositive === false ? 'text-rose-400' : 'text-gray-400'}`}>
                    {subLabel}
                </p>
            </div>
        </div>
    </Card>
);

const ResumeStatsRow = () => {
    const s = RESUME_STATS;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Resumes Created */}
            <StatCard
                icon="resumes"
                iconBg="from-purple-500 to-indigo-600"
                label={s.resumesCreated.label}
                value={s.resumesCreated.value}
                subLabel={s.resumesCreated.change}
                isPositive={s.resumesCreated.isPositive}
                valueColor="text-purple-400"
            />

            {/* Profile Views */}
            <StatCard
                icon="views"
                iconBg="from-blue-500 to-sky-600"
                label={s.profileViews.label}
                value={s.profileViews.value}
                subLabel={s.profileViews.change}
                isPositive={s.profileViews.isPositive}
                valueColor="text-sky-400"
            />

            {/* Downloads */}
            <StatCard
                icon="downloads"
                iconBg="from-emerald-500 to-teal-600"
                label={s.downloads.label}
                value={s.downloads.value}
                subLabel={s.downloads.change}
                isPositive={s.downloads.isPositive}
                valueColor="text-emerald-400"
            />

            {/* Resume Score */}
            <StatCard
                icon="score"
                iconBg="from-amber-500 to-orange-600"
                label={s.resumeScore.label}
                value={s.resumeScore.value}
                subLabel={s.resumeScore.change}
                isPositive={s.resumeScore.isPositive}
                valueColor="text-amber-400"
            />

            {/* Job Applications */}
            <StatCard
                icon="jobs"
                iconBg="from-indigo-500 to-purple-600"
                label={s.jobApplications.label}
                value={s.jobApplications.value}
                subLabel={s.jobApplications.change}
                isPositive={s.jobApplications.isPositive}
                valueColor="text-indigo-400"
            />
        </div>
    );
};

export default ResumeStatsRow;
