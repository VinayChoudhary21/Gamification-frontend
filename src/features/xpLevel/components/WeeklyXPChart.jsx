import Card from '../../../components/ui/Card/Card';
import { WEEKLY_XP } from '../services/xpLevelData';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Cell,
} from 'recharts';
import { FaArrowUp } from 'react-icons/fa';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 shadow-xl">
                <p className="text-[10px] text-slate-400 font-bold">{label}</p>
                <p className="text-xs font-black text-indigo-400 mt-0.5">{payload[0].value.toLocaleString()} XP</p>
            </div>
        );
    }
    return null;
};

const WeeklyXPChart = () => {
    const maxXP = Math.max(...WEEKLY_XP.map((d) => d.xp));

    return (
        <Card className="border border-slate-200/80 bg-white flex-1 min-w-0 h-full">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider">This Week's XP</h2>
                <div className="flex items-center gap-1">
                    <FaArrowUp className="w-2.5 h-2.5 text-emerald-500" />
                    <span className="text-[11px] font-bold text-emerald-500">18% from last week</span>
                </div>
            </div>

            <div className="h-36">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={WEEKLY_XP} margin={{ top: 4, right: 4, left: -28, bottom: 0 }} barSize={14}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis
                            dataKey="day"
                            tick={{ fill: '#94a3b8', fontSize: 9.5, fontWeight: 600 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fill: '#94a3b8', fontSize: 9.5, fontWeight: 600 }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v) => v === 0 ? '0' : `${v / 1000}k`}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.04)' }} />
                        <Bar dataKey="xp" radius={[3, 3, 0, 0]}>
                            {WEEKLY_XP.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.xp === maxXP ? '#6366f1' : '#3b4276'}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default WeeklyXPChart;
