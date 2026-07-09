import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { SQL_PROGRESS_TOPICS } from '../services/sqlArenaData';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const SQLProgressPanel = () => {
    const overall = 82;
    const donut = [
        { value: overall, color: '#5d72ff' },
        { value: 100 - overall, color: '#1a1d2e' },
    ];

    return (
        <Card>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-white">Your SQL Progress</h2>
                <Link to="/sql-arena/analytics" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                    View Analytics →
                </Link>
            </div>

            <div className="flex items-center gap-4">
                {/* Donut */}
                <div className="relative w-28 h-28 flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={donut} cx="50%" cy="50%" innerRadius={36} outerRadius={54}
                                startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
                                {donut.map((d, i) => <Cell key={i} fill={d.color} />)}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-xl font-extrabold text-white leading-none">{overall}%</p>
                        <p className="text-[9px] text-gray-500 mt-0.5 text-center leading-tight">Overall<br />Progress</p>
                    </div>
                </div>

                {/* Topic bars */}
                <div className="flex-1 space-y-2">
                    {SQL_PROGRESS_TOPICS.map((t) => (
                        <div key={t.label} className="flex items-center gap-2">
                            <span className="text-[11px] text-gray-400 w-20 flex-shrink-0">{t.label}</span>
                            <div className="flex-1 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                                <div className="h-full rounded-full transition-all duration-700"
                                    style={{ width: `${t.pct}%`, backgroundColor: t.color }} />
                            </div>
                            <span className="text-[11px] font-bold text-white w-8 text-right flex-shrink-0">{t.pct}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
};

export default SQLProgressPanel;
