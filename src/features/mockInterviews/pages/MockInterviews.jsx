import Button from '../../../components/ui/Button/Button';
import InterviewStatsRow from '../components/InterviewStatsRow';
import InterviewTypes from '../components/InterviewTypes';
import PerformancePanel from '../components/PerformancePanel';
import RecentInterviewsTable from '../components/RecentInterviewsTable';
import UpcomingInterviews from '../components/UpcomingInterviews';
import PrepResources from '../components/PrepResources';
import InterviewTips from '../components/InterviewTips';
import { FaPlus } from 'react-icons/fa';

const MockInterviews = () => (
    <div className="space-y-5 max-w-[1600px]">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
                <h1 className="text-lg font-extrabold text-white">Good Morning, Rahul! 👋</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                    Practice mock interviews, get expert feedback and improve your interview skills.
                </p>
            </div>
            <Button variant="primary" size="md" leftIcon={<FaPlus className="w-3 h-3" />}>
                Schedule Interview
            </Button>
        </div>

        {/* ── Row 1: 5 stat cards ── */}
        <InterviewStatsRow />

        {/* ── Row 2: Interview Types (left) + Performance (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-4">
            <InterviewTypes />
            <PerformancePanel />
        </div>

        {/* ── Row 3: Recent Interviews (left) + Upcoming (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4">
            <RecentInterviewsTable />
            <UpcomingInterviews />
        </div>

        {/* ── Row 4: Prep Resources (left) + Tips (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-4">
            <PrepResources />
            <InterviewTips />
        </div>

    </div>
);

export default MockInterviews;
