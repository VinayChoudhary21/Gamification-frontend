import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { XP_DISTRIBUTION, STATS } from '../services/dashboardData';
import { FaChevronDown } from 'react-icons/fa';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#6A37F9', '#007AFB', '#FE9404', '#05AD72', '#AAAFE3', '#0180A9'];

const CustomTooltip = ({ active, payload }) => {
    if (active && payload?.length) {
        const i = XP_DISTRIBUTION.findIndex(d => d.name === payload[0].name);
        return (
            <div className="bg-white border border-slate-200 rounded-xl px-2 py-1.5 shadow text-[9px] font-bold text-[#1D1D42]">
                <p>{payload[0].name}</p>
                <p className="text-gray-400">{XP_DISTRIBUTION[i]?.xp}</p>
                <p style={{ color: COLORS[i] }}>{payload[0].value}%</p>
            </div>
        );
    }
    return null;
};

const PERIODS = ['This Month', 'Last Month', 'All Time'];

const XPDistribution = () => {
    const [open, setOpen] = useState(false);
    const [period, setPeriod] = useState('This Month');

    return (
        <Card 
            className="border border-slate-200/80 bg-white flex flex-col justify-between"
            style={{
                height: '290px',
                padding: '16px',
                gap: '16px',
                borderRadius: '8px',
                opacity: 1,
                transform: 'rotate(0deg)'
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-[11px] font-extrabold text-[#1D1D42] uppercase tracking-wider">XP Distribution</h2>
                <div className="relative">
                    <button onClick={() => setOpen(p => !p)}
                        className="flex items-center gap-1 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-gray-500 text-[9px] font-bold cursor-pointer hover:border-slate-300 select-none">
                        {period} <FaChevronDown className="w-2.5 h-2.5" />
                    </button>
                    {open && (
                        <div className="absolute right-0 mt-1 w-24 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">
                            {PERIODS.map(p => (
                                <button key={p} onClick={() => { setPeriod(p); setOpen(false); }}
                                    className="w-full text-left px-2.5 py-1.5 text-[9px] font-semibold text-gray-600 hover:bg-slate-50">
                                    {p}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Donut — larger to fill card */}
            <div className="relative mx-auto" style={{ width: 120, height: 120 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={XP_DISTRIBUTION} cx="50%" cy="50%"
                            innerRadius={34} outerRadius={55}
                            dataKey="value" strokeWidth={2} stroke="#fff">
                            {XP_DISTRIBUTION.map((_, i) => (
                                <Cell key={i} fill={COLORS[i]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                    <span className="text-[8px] text-gray-400 font-bold mb-0.5 uppercase tracking-wide">Coins Balance</span>
                    <span className="text-sm font-black text-[#1D1D42] leading-none">{STATS.coinsBalance.value}</span>
                </div>
            </div>

            {/* Legend — compact, all 6 items */}
            <div className="space-y-1">
                {XP_DISTRIBUTION.map((item, i) => (
                    <div key={item.name} className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                            <span className="text-[9px] text-gray-500 font-semibold truncate">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                            <span className="text-[9px] font-black text-[#1D1D42]">{item.value}%</span>
                            <span className="text-[8px] text-gray-400">({item.xp.split(' ')[0]})</span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default XPDistribution;
