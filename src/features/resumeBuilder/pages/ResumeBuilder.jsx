import ResumeStatsRow from '../components/ResumeStatsRow';
import GetStartedFlow from '../components/GetStartedFlow';
import ResumeSectionsList from '../components/ResumeSectionsList';
import ChooseTemplateGrid from '../components/ChooseTemplateGrid';
import ResumePreviewSheet from '../components/ResumePreviewSheet';
import ResumeAnalysisSuggestions from '../components/ResumeAnalysisSuggestions';
import Button from '../../../components/ui/Button/Button';
import { FaFileInvoice, FaPlus, FaFolderOpen } from 'react-icons/fa';

const ResumeBuilder = () => {
    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                        <FaFileInvoice className="w-6 h-6 text-primary-400" />
                        <span>Resume Builder</span>
                    </h1>
                    <div className="mt-1">
                        <h2 className="text-sm font-bold text-white">Good Morning, Rahul! 👋</h2>
                        <p className="text-xs text-gray-400">
                            Create a professional resume that showcases your skills and gets you hired.
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<FaFolderOpen className="w-3.5 h-3.5" />}
                        className="flex-1 md:flex-none font-semibold text-xs py-2"
                    >
                        My Resumes
                    </Button>
                    <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<FaPlus className="w-3 h-3" />}
                        className="flex-1 md:flex-none font-bold text-xs py-2 shadow-md shadow-primary-500/25"
                    >
                        Create New Resume
                    </Button>
                </div>
            </div>

            {/* Main Stats Row */}
            <ResumeStatsRow />

            {/* Main Grid Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] 2xl:grid-cols-[1fr_400px] gap-4">
                {/* Left Column - Form Wizard & Stages */}
                <div className="space-y-5 min-w-0">
                    {/* Get Started Steps Stepper */}
                    <GetStartedFlow />

                    {/* Resume Sections Completeness Checklist */}
                    <ResumeSectionsList />

                    {/* Choose Template thumbnails grid */}
                    <ChooseTemplateGrid />
                </div>

                {/* Right Column - Sidebar Real-time Preview & Suggestions */}
                <div className="space-y-4">
                    {/* Resume Preview Sheet */}
                    <ResumePreviewSheet />

                    {/* Resume Analysis Suggestions */}
                    <ResumeAnalysisSuggestions />
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
