import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { PERFORMANCE_DATA } from '../services/mockInterviewsData';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const PerformancePanel = () => {
    const { overall, skills } = PERFORMANCE_DATA;
    const donut = [
        { value: overall, color: '#5d72ff' },
        { value: 100 - overall, color: '#1a1d2e' },
    ];

    return (
        <Card>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-white">Your Interview Performance</h2>
                <Link to="/mock-interviews/analytics" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                    View Analytics →
                </Link>
            </div>

            <div className="flex items-center gap-5">
                {/* Donut */}
                <div className="relative w-28 h-28 flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={donut} cx="50%" cy="50%"
                                innerRadius={36} outerRadius={54}
                                startAngle={90} endAngle={-270}
                                dataKey="value" strokeWidth={0}
                            >
                                {donut.map((d, i) => <Cell key={i} fill={d.color} />)}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-xl font-extrabold text-white leading-none">{overall}%</p>
                        <p className="text-[9px] text-gray-500 mt-0.5 text-center leading-tight">Overall<br />Performance</p>
                    </div>
                </div>

                {/* Skill bars */}
                <div className="flex-1 space-y-2">
                    {skills.map((skill) => (
                        <div key={skill.label} className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: skill.color }} />
                            <span className="text-[11px] text-gray-400 w-28 flex-shrink-0 truncate">{skill.label}</span>
                            <div className="flex-1 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                                <div className="h-full rounded-full transition-all duration-700"
                                    style={{ width: `${skill.pct}%`, backgroundColor: skill.color }} />
                            </div>
                            <span className="text-[11px] font-bold text-white w-8 text-right flex-shrink-0">{skill.pct}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
};

export default PerformancePanel;
