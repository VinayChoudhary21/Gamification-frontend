import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { STREAK_HISTORY } from '../services/streaksData';
import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, Cell,
} from 'recharts';
import { FaChevronDown } from 'react-icons/fa';

const PERIODS = ['Last 30 Days', 'Last 7 Days', 'Last 3 Months'];

// Expand raw data into daily bar heights (1 = active, 0 = missed)
const chartData = STREAK_HISTORY.map((d) => ({
    ...d,
    height: d.value === 1 ? Math.floor(Math.random() * 20) + 12 : 0,
}));

// Show only label every 7th item for readability
const tickFormatter = (val, index) => (index % 7 === 0 ? val : '');

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-dark-700 border border-dark-600 rounded-xl px-3 py-2 shadow-xl">
                <p className="text-xs text-gray-400">{label}</p>
                <p className="text-xs font-bold text-orange-400">
                    {payload[0].value > 0 ? '🔥 Active' : '❌ Missed'}
                </p>
            </div>
        );
    }
    return null;
};

const StreakHistoryChart = () => {
    const [period, setPeriod] = useState('Last 30 Days');

    return (
        <Card>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-white">Streak History</h2>
                <div className="relative flex items-center">
                    <select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        aria-label="Select period"
                        className="pl-3 pr-7 py-1.5 bg-dark-700 border border-dark-600 text-xs text-gray-300 rounded-lg
                       focus:outline-none focus:border-primary-500 appearance-none cursor-pointer hover:border-dark-500 transition-colors"
                    >
                        {PERIODS.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <FaChevronDown className="absolute right-2 w-2.5 h-2.5 text-gray-500 pointer-events-none" />
                </div>
            </div>

            {/* Bar chart */}
            <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }} barSize={10} barCategoryGap="20%">
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a2d4a" vertical={false} />
                        <XAxis
                            dataKey="date"
                            tick={{ fill: '#6b7280', fontSize: 9 }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={tickFormatter}
                            interval={0}
                        />
                        <YAxis
                            tick={{ fill: '#6b7280', fontSize: 9 }}
                            axisLine={false}
                            tickLine={false}
                            ticks={[0, 7, 14, 21, 28]}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(93,114,255,0.05)' }} />
                        <Bar dataKey="height" radius={[3, 3, 0, 0]}>
                            {chartData.map((entry, i) => (
                                <Cell key={i} fill={entry.value === 1 ? '#f97316' : '#2a2d4a'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default StreakHistoryChart;
