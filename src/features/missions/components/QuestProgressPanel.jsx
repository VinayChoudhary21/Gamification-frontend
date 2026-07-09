import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { QUEST_PROGRESS } from '../services/missionsData';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const QuestProgressPanel = () => {
    const { percentage, completed, inProgress, notStarted } = QUEST_PROGRESS;

    const donutData = [
        { value: completed.count, color: '#10b981' },
        { value: inProgress.count, color: '#5d72ff' },
        { value: notStarted.count, color: '#374151' },
    ];

    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Quest Progress</h2>
                <Link to="/missions/quests" className="text-xs text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
                    View All Quests →
                </Link>
            </div>

            {/* Donut */}
            <div className="relative w-36 h-36 mx-auto">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={donutData}
                            cx="50%"
                            cy="50%"
                            innerRadius={44}
                            outerRadius={66}
                            dataKey="value"
                            strokeWidth={2}
                            stroke="#1a1d2e"
                        >
                            {donutData.map((entry, i) => (
                                <Cell key={i} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p className="text-2xl font-extrabold text-white leading-none">{percentage}%</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Overall Progress</p>
                </div>
            </div>

            {/* Legend */}
            <div className="space-y-2">
                <LegendRow color="#10b981" label="Completed" count={completed.count} total={completed.total} />
                <LegendRow color="#5d72ff" label="In Progress" count={inProgress.count} total={inProgress.total} />
                <LegendRow color="#374151" label="Not Started" count={notStarted.count} total={notStarted.total} />
            </div>

            <Button variant="primary" size="sm" fullWidth>
                View All Quests
            </Button>
        </Card>
    );
};

const LegendRow = ({ color, label, count, total }) => (
    <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />
            <span className="text-xs text-gray-400">{label}</span>
        </div>
        <span className="text-xs font-bold text-white">{count}/{total}</span>
    </div>
);

export default QuestProgressPanel;
