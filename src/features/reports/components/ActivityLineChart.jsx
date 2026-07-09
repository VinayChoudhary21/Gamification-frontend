import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { ACTIVITY_OVERTIME } from '../services/reportsData';
import { FaChevronDown } from 'react-icons/fa';

const ActivityLineChart = () => {
    const { labels, values, tooltip } = ACTIVITY_OVERTIME;

    // Chart dimensions
    const width = 400;
    const height = 140;
    const paddingLeft = 30;
    const paddingRight = 15;
    const paddingTop = 15;
    const paddingBottom = 20;

    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;

    // Max value is 15 for scaling the Y axis
    const maxVal = 15;

    // Generate coordinate pairs
    const coordinates = values.map((val, idx) => {
        const x = paddingLeft + idx * (chartWidth / (values.length - 1));
        const y = height - paddingBottom - (val / maxVal) * chartHeight;
        return { x, y, val };
    });

    // Construct SVG paths
    const linePath = `M ${coordinates.map(c => `${c.x},${c.y}`).join(' L ')}`;
    const areaPath = `${linePath} L ${coordinates[coordinates.length - 1].x},${height - paddingBottom} L ${coordinates[0].x},${height - paddingBottom} Z`;

    // Last point coordinates for the tooltip bubble
    const lastPoint = coordinates[coordinates.length - 1];

    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Activity Over Time</h3>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-dark-900 border border-dark-700/60 rounded-lg text-gray-400 text-[10px] font-bold cursor-pointer hover:border-dark-600 select-none">
                    <span>Last 7 Days</span>
                    <FaChevronDown className="w-2 h-2" />
                </div>
            </div>

            {/* Graph area */}
            <div className="relative py-1 select-none">
                <svg className="w-full h-auto" viewBox={`0 0 ${width} ${height}`} fill="none">
                    <defs>
                        {/* Gradient Area under line */}
                        <linearGradient id="activityChartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.0" />
                        </linearGradient>
                        {/* Line Stroke Gradient */}
                        <linearGradient id="activityChartLineGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#818cf8" />
                            <stop offset="100%" stopColor="#c084fc" />
                        </linearGradient>
                    </defs>

                    {/* Horizontal Grid Lines & Y Axis Labels */}
                    {[0, 3, 6, 9, 12, 15].map((yVal) => {
                        const y = height - paddingBottom - (yVal / maxVal) * chartHeight;
                        return (
                            <g key={yVal}>
                                <text
                                    x={paddingLeft - 8}
                                    y={y + 3}
                                    fill="#6b7280"
                                    fontSize="8"
                                    textAnchor="end"
                                    fontWeight="bold"
                                >
                                    {yVal}
                                </text>
                                <line
                                    x1={paddingLeft}
                                    y1={y}
                                    x2={width - paddingRight}
                                    y2={y}
                                    stroke="#1f2937"
                                    strokeWidth="0.5"
                                    strokeDasharray="2 2"
                                    className="stroke-dark-700/40"
                                />
                            </g>
                        );
                    })}

                    {/* X Axis Labels */}
                    {labels.map((label, idx) => {
                        const x = paddingLeft + idx * (chartWidth / (labels.length - 1));
                        return (
                            <text
                                key={label}
                                x={x}
                                y={height - 5}
                                fill="#6b7280"
                                fontSize="8"
                                textAnchor="middle"
                                fontWeight="bold"
                            >
                                {label.split(' ')[0]}
                            </text>
                        );
                    })}

                    {/* Shaded Area Fill */}
                    <path d={areaPath} fill="url(#activityChartAreaGrad)" />

                    {/* Line Stroke */}
                    <path
                        d={linePath}
                        stroke="url(#activityChartLineGrad)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Interactive dots */}
                    {coordinates.map((c, idx) => (
                        <circle
                            key={idx}
                            cx={c.x}
                            cy={c.y}
                            r="3"
                            fill="#0c101f"
                            stroke={idx === coordinates.length - 1 ? '#c084fc' : '#818cf8'}
                            strokeWidth="1.5"
                            className="cursor-pointer transition-all duration-200 hover:r-4"
                        />
                    ))}

                    {/* Last Point Tooltip Bubble representation in SVG */}
                    <g transform={`translate(${lastPoint.x - 30}, ${lastPoint.y - 26})`}>
                        {/* Rounded Rect */}
                        <rect width="60" height="18" rx="5" fill="#c084fc" />
                        {/* Little triangle pointing down */}
                        <polygon points="26,18 34,18 30,22" fill="#c084fc" />
                        {/* Tooltip Text */}
                        <text
                            x="30"
                            y="11"
                            fill="#0c101f"
                            fontSize="8"
                            fontWeight="bold"
                            textAnchor="middle"
                        >
                            {tooltip}
                        </text>
                    </g>
                </svg>
            </div>

            {/* Bottom Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="px-5 py-1.5 text-[10px] font-bold">
                    View Activity Report
                </Button>
            </div>
        </Card>
    );
};

export default ActivityLineChart;
