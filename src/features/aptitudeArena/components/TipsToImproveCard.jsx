import Card from '../../../components/ui/Card/Card';
import { IMPROVEMENT_TIPS } from '../services/aptitudeArenaData';
import targetIllustrationImg from '../../../assets/aptitude_target.jpg';
import { FaSquare } from 'react-icons/fa';

const TipsToImproveCard = () => {
    return (
        <Card className="relative overflow-hidden">
            <h2 className="text-sm font-bold text-white mb-3">Tips to Improve</h2>

            <div className="flex items-center gap-4">
                {/* Left: Tips List */}
                <div className="flex-1 space-y-3 min-w-0">
                    {IMPROVEMENT_TIPS.map((tip) => (
                        <div key={tip.id} className="flex items-start gap-2">
                            <FaSquare className={`w-2 h-2 mt-1.5 flex-shrink-0 ${tip.color}`} />
                            <p className="text-[11px] font-semibold text-gray-400 leading-relaxed">
                                {tip.text}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Right: Target illustration image */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-2xl overflow-hidden bg-dark-700/30 border border-dark-600/30 flex items-center justify-center">
                    <img
                        src={targetIllustrationImg}
                        alt="Aptitude target illustration"
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                    />
                </div>
            </div>
        </Card>
    );
};

export default TipsToImproveCard;
