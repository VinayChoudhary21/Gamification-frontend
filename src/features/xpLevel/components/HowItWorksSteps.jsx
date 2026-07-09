import { HOW_IT_WORKS_STEPS } from '../services/xpLevelData';

/* Dashed connector between steps */
const Connector = () => (
    <div className="hidden lg:flex items-center justify-center flex-shrink-0 w-10 mt-[-24px]" aria-hidden="true">
        <div className="w-full border-t-2 border-dashed border-primary-500/40" />
    </div>
);

/* Single step card */
const StepCard = ({ step }) => {
    const isXP = step.icon === 'XP';

    return (
        <div className="flex flex-col items-center text-center flex-1 min-w-[120px]">
            {/* Step number badge */}
            <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center mb-3 text-white text-xs font-extrabold shadow-md glow-primary">
                {step.id}
            </div>

            {/* Icon circle */}
            <div
                className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-3 shadow-lg`}
                role="img"
                aria-label={step.title}
            >
                {isXP ? (
                    <span className="text-white font-extrabold text-2xl">XP</span>
                ) : (
                    <span className="text-3xl">{step.icon}</span>
                )}
            </div>

            {/* Label + description */}
            <p className="text-sm font-bold text-white mb-1">{step.title}</p>
            <p className="text-xs text-gray-500 leading-relaxed max-w-[140px]">{step.description}</p>
        </div>
    );
};

const HowItWorksSteps = () => (
    <div>
        <h1 className="text-lg font-extrabold text-white mb-0.5">How It Works</h1>
        <p className="text-sm text-gray-500 mb-6">
            Learn how you earn XP, level up, and unlock amazing rewards.
        </p>

        {/* Steps row */}
        <div className="bg-dark-800 border border-dark-700/60 rounded-2xl p-6">
            <div className="flex items-start gap-0 lg:gap-0 flex-wrap lg:flex-nowrap justify-between">
                {HOW_IT_WORKS_STEPS.map((step, index) => (
                    <div key={step.id} className="flex items-start flex-1 min-w-[120px]">
                        <StepCard step={step} />
                        {index < HOW_IT_WORKS_STEPS.length - 1 && <Connector />}
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default HowItWorksSteps;
