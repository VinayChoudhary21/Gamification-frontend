import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { DAILY_WORKOUT } from '../services/brainGymData';
import brainWorkoutImg from '../../../assets/brain_workout.jpg';
import { FaQuestionCircle, FaClock, FaGem, FaInfoCircle } from 'react-icons/fa';

const DailyWorkoutBanner = () => {
    const w = DAILY_WORKOUT;

    return (
        <div className="space-y-2">
            <div>
                <h2 className="text-sm font-bold text-white">Today's Workout</h2>
                <p className="text-xs text-gray-500">Complete your daily workout and earn Brain Points!</p>
            </div>

            <Card className="relative overflow-hidden bg-gradient-to-r from-primary-950/40 via-dark-800 to-dark-800 border-primary-500/20">
                {/* Background glow decorator */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

                <div className="flex flex-col md:flex-row items-center gap-6 py-2 px-1">
                    {/* Left: Illustration */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-2xl overflow-hidden bg-dark-700/50 border border-dark-600/40 flex items-center justify-center">
                        <img
                            src={brainWorkoutImg}
                            alt="Brain Gym Workout character"
                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                        />
                    </div>

                    {/* Center: Details */}
                    <div className="flex-1 text-center md:text-left space-y-3">
                        <div className="flex items-center justify-center md:justify-start gap-1.5">
                            <h3 className="text-lg font-extrabold text-white tracking-wide">{w.title}</h3>
                            <button
                                aria-label="About daily workout"
                                className="text-gray-500 hover:text-white transition-colors"
                            >
                                <FaInfoCircle className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 max-w-xl leading-relaxed">
                            {w.description}
                        </p>

                        {/* Badges/Info Row */}
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 pt-1">
                            <div className="flex items-center gap-1.5 text-xs text-gray-300">
                                <FaQuestionCircle className="w-3.5 h-3.5 text-purple-400" />
                                <span className="font-semibold">{w.questions} Questions</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-300">
                                <FaClock className="w-3.5 h-3.5 text-sky-400" />
                                <span className="font-semibold">{w.duration}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-primary-400">
                                <FaGem className="w-3.5 h-3.5 text-indigo-400" />
                                <span className="font-bold">+{w.points} Brain Points</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Action Button */}
                    <div className="flex-shrink-0 w-full md:w-auto pt-2 md:pt-0">
                        <Button
                            variant="primary"
                            size="lg"
                            className="w-full md:w-auto px-8 py-3 font-extrabold tracking-wide"
                        >
                            Start Workout
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default DailyWorkoutBanner;
