import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { XP_SUMMARY, NEXT_LEVEL_REWARDS } from '../services/xpLevelData';
import { FaArrowUp } from 'react-icons/fa';

/* ── Total XP Card ── */
const TotalXPCard = () => (
    <Card className="flex-1 min-w-0 border border-slate-200/80 bg-white">
        <div className="flex items-start gap-3">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md">
                <span className="text-white font-black text-lg">XP</span>
            </div>
            <div className="min-w-0">
                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Total XP</p>
                <p className="text-2xl font-black text-slate-800 leading-none">{XP_SUMMARY.totalXP.value}</p>
                <p className="text-[11px] text-slate-400 font-semibold mt-1 leading-normal">{XP_SUMMARY.totalXP.label}</p>
                <div className="flex items-center gap-1 mt-2">
                    <FaArrowUp className="w-2.5 h-2.5 text-emerald-500" />
                    <span className="text-[11px] font-bold text-emerald-500">{XP_SUMMARY.totalXP.change}</span>
                </div>
            </div>
        </div>
    </Card>
);

/* ── Current Level Card ── */
const CurrentLevelCard = () => (
    <Card className="flex-1 min-w-0 border border-slate-200/80 bg-white">
        <div className="flex items-start gap-3">
            <div
                className="w-14 h-14 flex items-center justify-center flex-shrink-0 shadow-sm"
                style={{
                    clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                    background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                }}
                aria-label={`Level ${XP_SUMMARY.currentLevel.value}`}
            >
                <span className="text-white font-black text-xl">{XP_SUMMARY.currentLevel.value}</span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Current Level</p>
                <p className="text-base font-black text-slate-800 leading-none">{XP_SUMMARY.currentLevel.label}</p>
                <p className="text-[11px] text-indigo-600 font-bold mt-1">
                    {XP_SUMMARY.currentLevel.xpToNext.toLocaleString()} XP to reach Level{' '}
                    {XP_SUMMARY.currentLevel.value + 1}
                </p>
                <ProgressBar
                    value={XP_SUMMARY.currentLevel.progress}
                    max={XP_SUMMARY.currentLevel.max}
                    size="xs"
                    color="primary"
                    className="mt-2"
                />
                <p className="text-[9px] text-slate-400 font-bold mt-1 text-right">
                    {XP_SUMMARY.currentLevel.progress.toLocaleString()} /{' '}
                    {XP_SUMMARY.currentLevel.max.toLocaleString()} XP
                </p>
            </div>
        </div>
    </Card>
);

/* ── Next Level Preview Card ── */
const NextLevelCard = () => (
    <Card className="flex-1 min-w-0 border border-[#2d325a]" style={{ background: '#1c1f37' }}>
        <div className="flex items-start gap-3">
            <div
                className="w-14 h-14 flex items-center justify-center flex-shrink-0 shadow-sm"
                style={{
                    clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                }}
                aria-label={`Level ${XP_SUMMARY.nextLevel.value}`}
            >
                <span className="text-white font-black text-xl">{XP_SUMMARY.nextLevel.value}</span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Next Level Preview</p>
                <p className="text-base font-black text-white leading-none">{XP_SUMMARY.nextLevel.label}</p>
                <p className="text-[11px] font-bold text-emerald-400 mt-1 mb-2">
                    Level {XP_SUMMARY.nextLevel.value} Rewards
                </p>
                <div className="space-y-1">
                    {NEXT_LEVEL_REWARDS.map((r, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <span className="text-xs flex-shrink-0" aria-hidden="true">{r.icon}</span>
                            <span className="text-[10.5px] text-slate-300 font-medium leading-none">{r.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </Card>
);

const XPSummaryCards = () => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <TotalXPCard />
        <CurrentLevelCard />
        <NextLevelCard />
    </div>
);

export default XPSummaryCards;
