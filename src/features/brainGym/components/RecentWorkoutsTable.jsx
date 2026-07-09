import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import Badge from '../../../components/ui/Badge/Badge';
import { RECENT_WORKOUTS } from '../services/brainGymData';
import { FaCalculator, FaPuzzlePiece, FaBrain, FaLightbulb, FaRandom } from 'react-icons/fa';

const TYPE_ICONS = {
    Aptitude: { icon: FaCalculator, color: 'text-purple-400' },
    Logic: { icon: FaPuzzlePiece, color: 'text-blue-400' },
    Memory: { icon: FaBrain, color: 'text-emerald-400' },
    'Problem Solving': { icon: FaLightbulb, color: 'text-orange-400' },
    Mixed: { icon: FaRandom, color: 'text-pink-400' },
};

const RecentWorkoutsTable = () => {
    return (
        <Card padding={false} className="overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-dark-700/60">
                <h2 className="text-sm font-bold text-white">Recent Workouts</h2>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <Table>
                    <Table.Head>
                        <Table.Tr>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5">Date & Time</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5">Workout Type</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Questions</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Accuracy</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Score</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Brain Points</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Status</Table.Th>
                        </Table.Tr>
                    </Table.Head>
                    <Table.Body>
                        {RECENT_WORKOUTS.map((w) => {
                            const typeInfo = TYPE_ICONS[w.type] || { icon: FaBrain, color: 'text-purple-400' };
                            const IconComponent = typeInfo.icon;

                            return (
                                <Table.Tr key={w.id} className="hover:bg-dark-700/20">
                                    <Table.Td className="text-xs text-gray-400 font-medium py-3">
                                        {w.dateTime}
                                    </Table.Td>
                                    <Table.Td className="py-3">
                                        <div className="flex items-center gap-2">
                                            <IconComponent className={`w-3.5 h-3.5 ${typeInfo.color}`} />
                                            <span className="text-xs font-semibold text-white">{w.type}</span>
                                        </div>
                                    </Table.Td>
                                    <Table.Td className="text-xs text-gray-300 text-center font-medium py-3">
                                        {w.questions}
                                    </Table.Td>
                                    <Table.Td className="text-xs text-gray-300 text-center font-semibold py-3">
                                        {w.accuracy}
                                    </Table.Td>
                                    <Table.Td className="text-xs text-gray-300 text-center font-bold py-3">
                                        {w.score}
                                    </Table.Td>
                                    <Table.Td className="text-xs text-emerald-400 text-center font-bold py-3">
                                        {w.points}
                                    </Table.Td>
                                    <Table.Td className="text-center py-3">
                                        <Badge variant={w.statusColor} size="xs" className="font-bold uppercase tracking-wide">
                                            {w.status}
                                        </Badge>
                                    </Table.Td>
                                </Table.Tr>
                            );
                        })}
                    </Table.Body>
                </Table>
            </div>

            {/* Footer view history link */}
            <div className="py-3 text-center border-t border-dark-700/60 bg-dark-800/40">
                <button
                    onClick={() => {}}
                    className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Workout History &gt;
                </button>
            </div>
        </Card>
    );
};

export default RecentWorkoutsTable;
