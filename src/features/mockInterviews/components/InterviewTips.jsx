import Card from '../../../components/ui/Card/Card';
import { INTERVIEW_TIPS } from '../services/mockInterviewsData';

const InterviewTips = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Tips to Ace Interviews</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
        </div>
        <div className="space-y-3">
            {INTERVIEW_TIPS.map((tip) => (
                <div key={tip.id} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-primary-500/15 border border-primary-500/25 flex items-center justify-center text-sm flex-shrink-0">
                        {tip.icon}
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed pt-0.5">{tip.text}</p>
                </div>
            ))}
        </div>
    </Card>
);

export default InterviewTips;
