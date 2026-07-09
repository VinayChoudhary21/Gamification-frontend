import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import Button from '../../../components/ui/Button/Button';
import { RECENT_PERFORMANCE } from '../services/aptitudeArenaData';

const RecentTestPerformance = () => {
    return (
        <Card padding={false} className="overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-dark-700/60">
                <h2 className="text-sm font-bold text-white">Recent Test Performance</h2>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <Table>
                    <Table.Head>
                        <Table.Tr>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5">Test Name</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5">Type</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Questions</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Score</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Accuracy</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Percentile</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5">Date</Table.Th>
                            <Table.Th className="text-[10px] text-gray-500 font-bold uppercase tracking-wider py-2.5 text-center">Action</Table.Th>
                        </Table.Tr>
                    </Table.Head>
                    <Table.Body>
                        {RECENT_PERFORMANCE.map((p) => (
                            <Table.Tr key={p.id} className="hover:bg-dark-700/20">
                                <Table.Td className="text-xs text-white font-bold py-3 truncate max-w-[200px]">
                                    {p.testName}
                                </Table.Td>
                                <Table.Td className="text-xs text-gray-400 py-3">
                                    {p.type}
                                </Table.Td>
                                <Table.Td className="text-xs text-gray-300 text-center font-medium py-3">
                                    {p.questions}
                                </Table.Td>
                                <Table.Td className="text-xs text-white text-center font-extrabold py-3">
                                    {p.score}
                                </Table.Td>
                                <Table.Td className="text-xs text-primary-400 text-center font-bold py-3">
                                    {p.accuracy}
                                </Table.Td>
                                <Table.Td className="text-xs text-emerald-400 text-center font-extrabold py-3">
                                    {p.percentile}
                                </Table.Td>
                                <Table.Td className="text-xs text-gray-400 py-3">
                                    {p.date}
                                </Table.Td>
                                <Table.Td className="text-center py-3">
                                    <Button
                                        variant="secondary"
                                        size="xs"
                                        className="font-bold border-dark-600 hover:border-primary-500/40 text-[10px] py-1 px-3"
                                        onClick={() => {}}
                                    >
                                        View
                                    </Button>
                                </Table.Td>
                            </Table.Tr>
                        ))}
                    </Table.Body>
                </Table>
            </div>

            {/* Footer link */}
            <div className="py-3 text-center border-t border-dark-700/60 bg-dark-800/40">
                <button
                    onClick={() => {}}
                    className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Test History &gt;
                </button>
            </div>
        </Card>
    );
};

export default RecentTestPerformance;
