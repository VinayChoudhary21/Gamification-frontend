import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { SUGGESTIONS } from '../services/resumeBuilderData';
import { FaAward, FaLink, FaSearch } from 'react-icons/fa';

const SUGGESTION_ICONS = {
    1: <FaAward className="w-4 h-4 text-emerald-400" />,
    2: <FaLink className="w-4 h-4 text-amber-400" />,
    3: <FaSearch className="w-4 h-4 text-sky-400" />,
};

const ResumeAnalysisSuggestions = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-white">Resume Analysis</h2>
                    <p className="text-[10px] text-gray-500 font-medium">Improve your resume with these suggestions.</p>
                </div>
                <a href="#suggestions" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All Suggestions
                </a>
            </div>

            {/* List */}
            <div className="space-y-3">
                {SUGGESTIONS.map((sug) => {
                    const icon = SUGGESTION_ICONS[sug.id] || <FaAward className="w-4 h-4 text-primary-400" />;

                    return (
                        <div
                            key={sug.id}
                            className="flex items-center justify-between gap-4 p-3 bg-dark-900/40 border border-dark-700/50 rounded-xl hover:border-dark-600 transition-all duration-200"
                        >
                            <div className="flex items-start gap-3 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    {icon}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="text-xs font-bold text-white truncate">{sug.title}</h3>
                                    <p className="text-[10px] text-gray-500 font-medium leading-tight mt-0.5 max-w-[220px]">
                                        {sug.description}
                                    </p>
                                </div>
                            </div>

                            {/* Improve action button */}
                            <Button variant="secondary" size="xs" className="text-[10px] font-bold px-3 py-1.5 flex-shrink-0">
                                {sug.actionLabel}
                            </Button>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default ResumeAnalysisSuggestions;
