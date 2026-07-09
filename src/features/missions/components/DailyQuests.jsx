import { useState, useEffect } from 'react';
import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import Button from '../../../components/ui/Button/Button';
import { DAILY_QUESTS } from '../services/missionsData';
import { FaCheckCircle } from 'react-icons/fa';

/* Live countdown timer */
const useCountdown = (initialSeconds) => {
    const [seconds, setSeconds] = useState(initialSeconds);
    useEffect(() => {
        const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
        return () => clearInterval(id);
    }, []);
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
};

const QuestRow = ({ quest }) => {
    const isCompleted = quest.status === 'completed';
    const pct = Math.round((quest.done / quest.total) * 100);

    return (
        <div className="flex items-center gap-3 py-3 border-b border-dark-700/40 last:border-0">
            {/* Icon */}
            <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${quest.iconBg} flex items-center justify-center text-base flex-shrink-0`}
                role="img" aria-label={quest.title}
            >
                {quest.icon}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-200 leading-tight">{quest.title}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{quest.desc}</p>
            </div>

            {/* XP + Coins */}
            <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                <span className="text-[10px] font-bold text-primary-400">+{quest.xp} XP</span>
                <span className="text-[10px] font-bold text-amber-400">🪙 +{quest.coins}</span>
            </div>

            {/* Progress */}
            <div className="flex flex-col items-end gap-1 w-24 flex-shrink-0">
                <ProgressBar
                    value={quest.done}
                    max={quest.total}
                    size="xs"
                    color={isCompleted ? 'success' : 'primary'}
                />
                <span className="text-[10px] text-gray-500">{quest.done}/{quest.total}</span>
            </div>

            {/* Action button */}
            {isCompleted ? (
                <div className="w-10 flex justify-center flex-shrink-0">
                    <FaCheckCircle className="w-5 h-5 text-emerald-400" aria-label="Completed" />
                </div>
            ) : (
                <Button variant="primary" size="xs" className="flex-shrink-0 w-10 justify-center">
                    Go
                </Button>
            )}
        </div>
    );
};

const DailyQuests = () => {
    const countdown = useCountdown(10 * 3600 + 24 * 60 + 35);

    return (
        <Card className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-start justify-between gap-2 mb-1 flex-wrap">
                <div>
                    <h2 className="text-sm font-bold text-white">Daily Quests</h2>
                    <p className="text-[10px] text-gray-600 mt-0.5">New quests every day. Complete all to earn bonus rewards!</p>
                </div>
                <div className="flex items-center gap-1.5 bg-dark-900/60 border border-dark-700 rounded-lg px-2 py-1">
                    <span className="text-[10px] text-gray-500">Resets in</span>
                    <span className="text-[10px] font-bold text-amber-400 tabular-nums">{countdown}</span>
                </div>
            </div>

            {/* Quest rows */}
            <div>
                {DAILY_QUESTS.map((q) => (
                    <QuestRow key={q.id} quest={q} />
                ))}
            </div>

            {/* Complete all banner */}
            <div className="mt-3 bg-gradient-to-r from-primary-900/40 to-purple-900/30 border border-primary-500/20 rounded-xl px-4 py-2 flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs text-gray-400">Complete all daily quests to earn</p>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                        <span className="text-purple-400">💎</span>
                        <span className="text-xs font-bold text-white">+500 XP</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-amber-400">🪙</span>
                        <span className="text-xs font-bold text-white">+100 Coins</span>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default DailyQuests;
