import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { LEARNING_INSIGHTS } from '../services/aiCoachData';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FaChevronDown } from 'react-icons/fa';

const LearningInsights = () => {
    const [period, setPeriod] = useState('This Week');
    const { overall, topics } = LEARNING_INSIGHTS;

    const donut = [
        { value: overall, color: '#5d72ff' },
        { value: 100 - overall, color: '#1a1d2e' },
    ];

    return (
        <Card>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-white">Your Learning Insights</h2>
                <div className="relative flex items-center">
                    <select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        aria-label="Select period"
                        className="pl-2 pr-6 py-1 bg-dark-700 border border-dark-600 text-[10px] text-gray-300 rounded-lg
                       focus:outline-none appearance-none cursor-pointer"
                    >
                        <option>This Week</option>
                        <option>This Month</option>
                        <option>All Time</option>
                    </select>
                    <FaChevronDown className="absolute right-1.5 w-2 h-2 text-gray-500 pointer-events-none" />
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Donut */}
                <div className="relative w-24 h-24 flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={donut} cx="50%" cy="50%" innerRadius={28} outerRadius={44}
                                startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
                                {donut.map((d, i) => <Cell key={i} fill={d.color} />)}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-base font-extrabold text-white leading-none">{overall}%</p>
                        <p className="text-[8px] text-gray-500 mt-0.5 text-center leading-tight">Overall<br />Progress</p>
                    </div>
                </div>

                {/* Bars */}
                <div className="flex-1 space-y-1.5">
                    {topics.map((t) => (
                        <div key={t.label} className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                            <span className="text-[10px] text-gray-400 flex-shrink-0 w-24 truncate">{t.label}</span>
                            <div className="flex-1 h-1 bg-dark-700 rounded-full overflow-hidden">
                                <div className="h-full rounded-full transition-all duration-700"
                                    style={{ width: `${t.pct}%`, backgroundColor: t.color }} />
                            </div>
                            <span className="text-[10px] font-bold text-white w-7 text-right flex-shrink-0">{t.pct}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
};

export default LearningInsights;
