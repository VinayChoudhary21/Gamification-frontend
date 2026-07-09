import Card from '../../../components/ui/Card/Card';
import { STEPS } from '../services/resumeBuilderData';
import { FaFileAlt, FaUserEdit, FaPalette, FaCheckDouble } from 'react-icons/fa';

const STEP_ICONS = {
    1: <FaFileAlt className="w-4 h-4" />,
    2: <FaUserEdit className="w-4 h-4" />,
    3: <FaPalette className="w-4 h-4" />,
    4: <FaCheckDouble className="w-4 h-4" />,
};

const GetStartedFlow = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div>
                <h2 className="text-sm font-bold text-white">Get Started</h2>
                <p className="text-[10px] text-gray-500 font-medium">Follow these steps to build your perfect resume.</p>
            </div>

            {/* Stepper horizontal flow */}
            <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 py-4 px-2">
                {/* Horizontal line connector in background (only on md and up) */}
                <div className="absolute top-[44px] left-[10%] right-[10%] h-0.5 border-t border-dashed border-dark-600/50 hidden md:block -z-10" />

                {STEPS.map((step, idx) => {
                    const isActive = step.status === 'active';
                    return (
                        <div key={step.id} className="flex flex-row md:flex-col items-center gap-3 flex-1 w-full text-left md:text-center z-10 group">
                            {/* Step icon shield */}
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 flex-shrink-0
                                    ${isActive
                                        ? 'bg-primary-500/20 border-primary-500 text-primary-400 glow-primary'
                                        : 'bg-dark-900 border-dark-600 text-gray-500'
                                    }`}
                            >
                                {STEP_ICONS[step.id]}
                            </div>

                            {/* Label and description */}
                            <div className="min-w-0">
                                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">
                                    Step {step.id}
                                </span>
                                <h4 className={`text-xs font-bold transition-colors mt-0.5 ${isActive ? 'text-white' : 'text-gray-400'}`}>
                                    {step.title}
                                </h4>
                                <p className="text-[10px] text-gray-500 font-medium mt-0.5 leading-tight max-w-[150px] mx-auto">
                                    {step.description}
                                </p>
                            </div>

                            {/* Mobile arrow connector */}
                            {idx < STEPS.length - 1 && (
                                <div className="h-4 border-l border-dashed border-dark-600/50 block md:hidden ml-5" />
                            )}
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default GetStartedFlow;
