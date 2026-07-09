import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { SCORE_TREND_DATA } from '../services/aptitudeArenaData';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-dark-700 border border-dark-600 rounded-xl px-3 py-2">
                <p className="text-xs text-gray-400">{label}</p>
                <p className="text-sm font-bold text-primary-400">{payload[0].value} Score</p>
            </div>
        );
    }
    return null;
};

const AptitudeScoreTrend = () => {
    const [period, setPeriod] = useState('Last 7 Days');

    return (
        <Card className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Aptitude Score Trend</h2>
                <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="bg-dark-700 border border-dark-600 text-[10px] text-gray-300 rounded-lg px-2.5 py-1 focus:outline-none focus:border-primary-500 cursor-pointer"
                >
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                    <option>All Time</option>
                </select>
            </div>

            <div className="h-36 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={SCORE_TREND_DATA} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                        <defs>
                            <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#5d72ff" stopOpacity={0.4} />
                                <stop offset="100%" stopColor="#5d72ff" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a2d4a" vertical={false} />
                        <XAxis
                            dataKey="date"
                            tick={{ fill: '#6b7280', fontSize: 9 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            domain={[0, 100]}
                            ticks={[0, 25, 50, 75, 100]}
                            tick={{ fill: '#6b7280', fontSize: 9 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="score"
                            stroke="#5d72ff"
                            strokeWidth={2.5}
                            fill="url(#scoreGradient)"
                            dot={{ r: 3, fill: '#5d72ff', strokeWidth: 0 }}
                            activeDot={{ r: 5, fill: '#5d72ff' }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default AptitudeScoreTrend;
