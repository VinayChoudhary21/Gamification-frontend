import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import { XP_TREND } from '../services/dashboardData';
import { FaChevronDown } from 'react-icons/fa';
import {
    ResponsiveContainer, AreaChart, Area,
    XAxis, YAxis, Tooltip, ReferenceDot,
} from 'recharts';

const PERIODS = ['Last 7 Days', 'Last 30 Days', 'Last 3 Months'];

/* Always-visible purple badge on last data point */
const LastPointLabel = ({ viewBox, value }) => {
    if (!viewBox) return null;
    const { x, y } = viewBox;
    const label = `${(value / 1000).toFixed(0) * 1000 === value ? value / 1000 + 'K' : value.toLocaleString()} XP`;
    const w = 72, h = 26, r = 8;
    const cx = x - w / 2;
    const cy = y - h - 10;
    const arrowX = x;
    const arrowY = cy + h;

    return (
        <g>
            {/* Badge */}
            <rect x={cx} y={cy} width={w} height={h} rx={r} fill="#5C2AF0" />
            {/* Arrow */}
            <polygon
                points={`${arrowX - 6},${arrowY} ${arrowX + 6},${arrowY} ${arrowX},${arrowY + 7}`}
                fill="#5C2AF0"
            />
            {/* Text */}
            <text
                x={cx + w / 2} y={cy + h / 2 + 4}
                textAnchor="middle"
                fill="white"
                fontSize={11}
                fontWeight="800"
                fontFamily="sans-serif"
            >
                {value.toLocaleString()} XP
            </text>
        </g>
    );
};

/* Open circle dot */
const OpenDot = (props) => {
    const { cx, cy } = props;
    return (
        <circle
            cx={cx} cy={cy} r={5}
            fill="white"
            stroke="#5C2AF0"
            strokeWidth={2.5}
        />
    );
};

const XPTrendChart = () => {
    const [open, setOpen] = useState(false);
    const [period, setPeriod] = useState('Last 7 Days');

    const lastPoint = XP_TREND[XP_TREND.length - 1];

    return (
        <Card 
            className="border border-slate-200/80 bg-white flex flex-col justify-between"
            style={{
                width: '352px',
                height: '290px',
                maxWidth: '100%',
                padding: '16px',
                gap: '24px',
                borderRadius: '6px',
                opacity: 1,
                transform: 'rotate(0deg)'
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-extrabold text-[#1D1D42]">XP Trend</h2>
                <div className="relative">
                    <button
                        onClick={() => setOpen(p => !p)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-gray-500 text-xs font-bold cursor-pointer hover:border-slate-300 select-none"
                    >
                        {period} <FaChevronDown className="w-2.5 h-2.5" />
                    </button>
                    {open && (
                        <div className="absolute right-0 mt-1 w-32 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">
                            {PERIODS.map(p => (
                                <button key={p} onClick={() => { setPeriod(p); setOpen(false); }}
                                    className="w-full text-left px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-slate-50">
                                    {p}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Chart — fills remaining height */}
            <div className="flex-1" style={{ minHeight: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={XP_TREND} margin={{ top: 50, right: 16, left: -8, bottom: 4 }}>
                        <defs>
                            <linearGradient id="xpFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#5C2AF0" stopOpacity={0.4} />
                                <stop offset="100%" stopColor="#5C2AF0" stopOpacity={0.0} />
                            </linearGradient>
                        </defs>

                        <XAxis
                            dataKey="date"
                            tick={{ fill: '#9ba3bb', fontSize: 9.5, fontWeight: 600 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fill: '#9ba3bb', fontSize: 9.5, fontWeight: 600 }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={v => v === 0 ? '0' : `${v / 1000}K`}
                            ticks={[0, 1000, 2000, 3000, 4000, 5000]}
                        />

                        {/* No tooltip — we use ReferenceDot label instead */}
                        <Tooltip contentStyle={{ display: 'none' }} cursor={false} />

                        <Area
                            type="linear"
                            dataKey="xp"
                            stroke="#5C2AF0"
                            strokeWidth={2}
                            fill="url(#xpFill)"
                            dot={<OpenDot />}
                            activeDot={{ r: 6, fill: 'white', stroke: '#5C2AF0', strokeWidth: 2 }}
                        />

                        {/* Always-visible badge on last point */}
                        <ReferenceDot
                            x={lastPoint.date}
                            y={lastPoint.xp}
                            r={0}
                            label={<LastPointLabel value={lastPoint.xp} />}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default XPTrendChart;
