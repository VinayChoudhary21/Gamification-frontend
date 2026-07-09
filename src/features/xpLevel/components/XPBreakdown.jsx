import Card from '../../../components/ui/Card/Card';
import { XP_BREAKDOWN } from '../services/xpLevelData';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { FaBookOpen, FaBullseye, FaFileAlt, FaEdit, FaEllipsisH } from 'react-icons/fa';

const COLORS_MAP = {
    'Learning Activities': '#6C3EF4', // Purple
    'Practice & Challenges': '#38BDF8', // Sky Blue
    'Assessments & Tests': '#10B981', // Teal
    'Assignments': '#F59E0B', // Orange
    'Others': '#94A3B8', // Grey
};

const ICONS_MAP = {
    'Learning Activities': FaBookOpen,
    'Practice & Challenges': FaBullseye,
    'Assessments & Tests': FaFileAlt,
    'Assignments': FaEdit,
    'Others': FaEllipsisH,
};

const DONUT_COLORS = XP_BREAKDOWN.map((b) => COLORS_MAP[b.name] || b.barColor);

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        const color = COLORS_MAP[payload[0].name] || payload[0].payload.barColor;
        return (
            <div className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 shadow-xl">
                <p className="text-[10px] font-bold text-white">{payload[0].name}</p>
                <p className="text-[10px] text-slate-400 font-semibold">{payload[0].payload.xp}</p>
                <p className="text-xs font-black mt-0.5" style={{ color: color }}>
                    {payload[0].value}%
                </p>
            </div>
        );
    }
    return null;
};

const IconBadge = ({ icon: Icon, color }) => (
    <div 
        className="w-6 h-6 rounded-md flex items-center justify-center text-white flex-shrink-0"
        style={{ backgroundColor: color }}
    >
        <Icon className="w-3 h-3" />
    </div>
);

const BreakdownRow = ({ item }) => {
    const color = COLORS_MAP[item.name] || item.barColor;
    const Icon = ICONS_MAP[item.name] || FaEllipsisH;
    
    return (
        <div className="flex items-center gap-3">
            <IconBadge icon={Icon} color={color} />
            <span className="text-[11px] text-slate-700 font-bold w-32 truncate flex-shrink-0">{item.name}</span>
            {/* Bar */}
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${item.percent}%`, backgroundColor: color }}
                />
            </div>
            <span className="text-[11px] font-black text-slate-700 w-8 text-right flex-shrink-0">{item.percent}%</span>
            <span className="text-[10px] text-slate-400 font-bold w-16 text-right flex-shrink-0">({item.xp.split(' ')[0]})</span>
        </div>
    );
};

const XPBreakdown = () => {
    return (
        <Card className="border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col h-full justify-between">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">XP Breakdown</h2>

            <div className="flex flex-col lg:flex-row items-center gap-6">
                {/* Left: Bars */}
                <div className="flex-1 w-full space-y-3 min-w-0">
                    {XP_BREAKDOWN.map((item) => (
                        <BreakdownRow key={item.name} item={item} />
                    ))}
                </div>

                {/* Right: Donut */}
                <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="relative w-36 h-36">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={XP_BREAKDOWN}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={42}
                                    outerRadius={62}
                                    dataKey="percent"
                                    nameKey="name"
                                    strokeWidth={2}
                                    stroke="#ffffff"
                                >
                                    {XP_BREAKDOWN.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={DONUT_COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center label */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <p className="text-lg font-black text-slate-800 leading-tight">18,450</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Total XP</p>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default XPBreakdown;
