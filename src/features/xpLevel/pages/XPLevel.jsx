import { useState } from 'react';

import XPPageHeader from '../components/XPPageHeader';

// Overview tab
import XPSummaryCards from '../components/XPSummaryCards';
import WeeklyXPChart from '../components/WeeklyXPChart';
import LevelProgressTrack from '../components/LevelProgressTrack';
import XPEarningActivities from '../components/XPEarningActivities';
import LevelBenefitsPanel from '../components/LevelBenefitsPanel';
import XPBreakdown from '../components/XPBreakdown';
import HowToEarnXP from '../components/HowToEarnXP';
import MotivationBanner from '../components/MotivationBanner';

// XP History tab
import XPHistoryStats from '../components/XPHistoryStats';
import XPHistoryTable from '../components/XPHistoryTable';

// Level Benefits tab
import CurrentLevelCard from '../components/CurrentLevelCard';
import LevelTiersCarousel from '../components/LevelTiersCarousel';
import BenefitsComparisonTable from '../components/BenefitsComparisonTable';
import LevelBenefitsFooter from '../components/LevelBenefitsFooter';

// How it Works tab
import HowItWorksSteps from '../components/HowItWorksSteps';
import XPConceptsGrid from '../components/XPConceptsGrid';
import JourneyIllustration from '../components/JourneyIllustration';
import ProTipBanner from '../components/ProTipBanner';

import { LEVEL_TIERS } from '../services/xpLevelData';

const XPLevel = () => {
    const [activeTab, setActiveTab] = useState('Overview');

    // Level Benefits: track which tier is selected in carousel
    const defaultTier = LEVEL_TIERS.find((t) => t.isCurrent)?.id ?? 6;
    const [selectedTier, setSelectedTier] = useState(defaultTier);

    return (
        <div className="space-y-4 max-w-[1600px]">

            {/* ── Shared page header with tabs ── */}
            <XPPageHeader activeTab={activeTab} onTabChange={setActiveTab} />

            {/* ═══════════════════════════════════════════════════════
          Tab: Overview
      ════════════════════════════════════════════════════════ */}
            {activeTab === 'Overview' && (
                <div className="space-y-4">
                    {/* Row 1: Summary Cards & Chart */}
                    <div className="flex flex-col xl:flex-row gap-4 items-stretch">
                        <div className="flex-1 min-w-0">
                            <XPSummaryCards />
                        </div>
                        <div className="w-full xl:w-80 flex-shrink-0">
                            <WeeklyXPChart />
                        </div>
                    </div>

                    {/* Row 2: 3-Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
                        {/* Col 1: Level Progress + XP Breakdown */}
                        <div className="flex flex-col gap-4">
                            <LevelProgressTrack />
                            <div className="flex-1">
                                <XPBreakdown />
                            </div>
                        </div>

                        {/* Col 2: XP Earning Activities */}
                        <div className="flex flex-col">
                            <XPEarningActivities />
                        </div>

                        {/* Col 3: Level Benefits */}
                        <div className="flex flex-col">
                            <LevelBenefitsPanel />
                        </div>
                    </div>

                    {/* Row 3: How to Earn XP */}
                    <HowToEarnXP />

                    {/* Row 4: Motivation Banner */}
                    <MotivationBanner />
                </div>
            )}

            {/* ═══════════════════════════════════════════════════════
          Tab: XP History
      ════════════════════════════════════════════════════════ */}
            {activeTab === 'XP History' && (
                <>
                    <XPHistoryStats />
                    <XPHistoryTable />
                </>
            )}

            {/* ═══════════════════════════════════════════════════════
          Tab: Level Benefits
      ════════════════════════════════════════════════════════ */}
            {activeTab === 'Level Benefits' && (
                <>
                    <div className="flex gap-4 items-start">
                        <div className="w-56 flex-shrink-0">
                            <CurrentLevelCard />
                        </div>
                        <div className="flex-1 min-w-0">
                            <LevelTiersCarousel
                                selectedTier={selectedTier}
                                onSelectTier={setSelectedTier}
                            />
                        </div>
                    </div>
                    <BenefitsComparisonTable />
                    <LevelBenefitsFooter />
                </>
            )}

            {/* ═══════════════════════════════════════════════════════
          Tab: How it Works
      ════════════════════════════════════════════════════════ */}
            {activeTab === 'How it Works' && (
                <>
                    {/* Row 1: 6-step flow */}
                    <HowItWorksSteps />

                    {/* Row 2: Concepts grid (left) + Journey illustration (right) */}
                    <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-4">
                        <XPConceptsGrid />
                        <JourneyIllustration />
                    </div>

                    {/* Row 3: Pro Tip banner */}
                    <ProTipBanner />
                </>
            )}

        </div>
    );
};

export default XPLevel;
