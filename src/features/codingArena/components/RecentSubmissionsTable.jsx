import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import Badge from '../../../components/ui/Badge/Badge';
import { SUBMISSIONS } from '../services/codingArenaData';
import { FaPython, FaJava, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { SiCplusplus } from 'react-icons/si';

const getLanguageIcon = (lang) => {
    switch (lang.toLowerCase()) {
        case 'c++':
            return <SiCplusplus className="w-4 h-4 text-[#5d72ff] flex-shrink-0" />;
        case 'java':
            return <FaJava className="w-4 h-4 text-[#f97316] flex-shrink-0" />;
        case 'python':
            return <FaPython className="w-4 h-4 text-[#00b4d8] flex-shrink-0" />;
        default:
            return null;
    }
};

const RecentSubmissionsTable = () => {
    return (
        <Card className="flex flex-col gap-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Recent Submissions</h2>
                <a href="#submissions" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All Submissions &gt;
                </a>
            </div>

            {/* Submissions Table */}
            <div className="border border-dark-700/40 rounded-xl overflow-hidden bg-dark-900/20">
                <Table>
                    <Table.Head>
                        <Table.Tr className="bg-dark-900/35">
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Problem</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Language</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Status</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Time</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Memory</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Score</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Submitted On</Table.Th>
                        </Table.Tr>
                    </Table.Head>
                    <Table.Body>
                        {SUBMISSIONS.map((sub) => {
                            const isAccepted = sub.status === 'Accepted';
                            const diffVariant = sub.difficulty === 'Easy' ? 'success' : 'warning';

                            return (
                                <Table.Tr key={sub.id} className="border-b border-dark-700/30 text-xs">
                                    {/* Problem Title & Badge */}
                                    <Table.Td className="py-2.5 px-3 font-semibold text-white">
                                        <div className="flex items-center gap-2">
                                            <span>{sub.problem}</span>
                                            <Badge variant={diffVariant} size="xs">
                                                {sub.difficulty}
                                            </Badge>
                                        </div>
                                    </Table.Td>

                                    {/* Language */}
                                    <Table.Td className="py-2.5 px-3">
                                        <div className="flex items-center gap-1.5 font-medium text-gray-300">
                                            {getLanguageIcon(sub.language)}
                                            <span>{sub.language}</span>
                                        </div>
                                    </Table.Td>

                                    {/* Status */}
                                    <Table.Td className="py-2.5 px-3">
                                        <div className={`flex items-center gap-1 font-bold ${isAccepted ? 'text-emerald-400' : 'text-rose-400'}`}>
                                            {isAccepted ? (
                                                <FaCheckCircle className="w-3.5 h-3.5" />
                                            ) : (
                                                <FaTimesCircle className="w-3.5 h-3.5" />
                                            )}
                                            <span>{sub.status}</span>
                                        </div>
                                    </Table.Td>

                                    {/* Time */}
                                    <Table.Td className="py-2.5 px-3 font-medium text-gray-400">{sub.time}</Table.Td>

                                    {/* Memory */}
                                    <Table.Td className="py-2.5 px-3 font-medium text-gray-400">{sub.memory}</Table.Td>

                                    {/* Score */}
                                    <Table.Td className="py-2.5 px-3 font-bold text-white">{sub.score}</Table.Td>

                                    {/* Date */}
                                    <Table.Td className="py-2.5 px-3 text-gray-500 font-medium text-[11px]">{sub.submittedOn}</Table.Td>
                                </Table.Tr>
                            );
                        })}
                    </Table.Body>
                </Table>
            </div>
        </Card>
    );
};

export default RecentSubmissionsTable;
