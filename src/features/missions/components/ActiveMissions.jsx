import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { ACTIVE_MISSIONS, MISSION_TABS } from '../services/missionsData';
import { FaChevronRight } from 'react-icons/fa';

const HexLevel = ({ level, gradient }) => (
    <div
        className="w-10 h-10 flex items-center justify-center flex-shrink-0"
        style={{
            clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
            background: `linear-gradient(135deg, ${gradient === 'from-primary-500 to-purple-600' ? '#818cf8, #6366f1' :
                    gradient === 'from-emerald-500 to-teal-600' ? '#34d399, #10b981' :
                        gradient === 'from-amber-500 to-orange-600' ? '#fbbf24, #f97316' :
                            '#38bdf8, #0ea5e9'
                })`,
        }}
        aria-label={`Level ${level}`}
    >
        <span className="text-white font-extrabold text-sm">{level}</span>
    </div>
);

const MissionRow = ({ mission }) => (
    <div className="flex items-center gap-3 py-3 border-b border-dark-700/40 last:border-0">
        <HexLevel level={mission.level} gradient={mission.gradient} />

        <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white leading-tight mb-0.5">{mission.title}</p>
            <p className="text-[10px] text-gray-600 mb-2">{mission.desc}</p>
            <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500 flex-shrink-0">Progress</span>
                <ProgressBar value={mission.progress} max={100} size="xs" color="primary" className="flex-1" />
                <span className="text-[10px] font-bold text-white flex-shrink-0">{mission.progress}%</span>
            </div>
        </div>

        {/* Rewards */}
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <span className="text-[9px] text-gray-600">Rewards</span>
            <div className="flex items-center gap-1">
                <span className="text-[10px]">💎</span>
                <span className="text-[10px] font-bold text-primary-400">{mission.rewardXP.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
                <span className="text-[10px]">🪙</span>
                <span className="text-[10px] font-bold text-amber-400">{mission.rewardCoins}</span>
            </div>
        </div>

        <Button variant="primary" size="xs" className="flex-shrink-0">
            Continue
        </Button>
    </div>
);

const ActiveMissions = () => {
    const [activeTab, setActiveTab] = useState('All');

    return (
        <Card className="flex-1 min-w-0">
            {/* Header + Tabs */}
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <h2 className="text-sm font-bold text-white">Active Missions</h2>
            </div>

            <div className="flex items-center gap-1 mb-3" role="tablist">
                {MISSION_TABS.map((tab) => (
                    <button
                        key={tab}
                        role="tab"
                        aria-selected={activeTab === tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap
              ${activeTab === tab
                                ? 'gradient-primary text-white shadow-sm'
                                : 'text-gray-500 hover:text-gray-300 hover:bg-dark-700'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Mission rows */}
            <div>
                {ACTIVE_MISSIONS.map((m) => (
                    <MissionRow key={m.id} mission={m} />
                ))}
            </div>

            {/* View All */}
            <div className="flex justify-center mt-3">
                <Link
                    to="/missions"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Missions <FaChevronRight className="w-2.5 h-2.5" />
                </Link>
            </div>
        </Card>
    );
};

export default ActiveMissions;
