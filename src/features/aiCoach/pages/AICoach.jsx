import AIHeroSection from '../components/AIHeroSection';
import PersonalizedCards from '../components/PersonalizedCards';
import RecentConversations from '../components/RecentConversations';
import StuckBanner from '../components/StuckBanner';
import AIGlancePanel from '../components/AIGlancePanel';
import AskAboutPanel from '../components/AskAboutPanel';
import LearningInsights from '../components/LearningInsights';
import QuickTipsPanel from '../components/QuickTipsPanel';

const AICoach = () => (
    <div className="max-w-[1600px]">
        <div className="flex gap-4 items-start">

            {/* ── Left column ── */}
            <div className="flex-1 min-w-0 space-y-5">

                {/* Hero: greeting + chat input */}
                <AIHeroSection />

                {/* Personalized recommendation cards */}
                <PersonalizedCards />

                {/* Recent conversation history */}
                <RecentConversations />

                {/* Stuck on a problem banner */}
                <StuckBanner />
            </div>

            {/* ── Right sidebar panel ── */}
            <div className="w-64 xl:w-72 flex-shrink-0 space-y-4">
                <AIGlancePanel />
                <AskAboutPanel />
                <LearningInsights />
                <QuickTipsPanel />
            </div>

        </div>
    </div>
);

export default AICoach;
