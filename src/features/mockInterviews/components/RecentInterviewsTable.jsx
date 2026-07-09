import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import { RECENT_INTERVIEWS, TYPE_PILL } from '../services/mockInterviewsData';

const ScoreCell = ({ score }) => {
    const color = score >= 85 ? 'text-emerald-400' : score >= 75 ? 'text-amber-400' : 'text-red-400';
    return <span className={`text-xs font-bold ${color}`}>{score}%</span>;
};

const RecentInterviewsTable = () => (
    <Card padding={false}>
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-dark-700/60">
            <h2 className="text-sm font-bold text-white">Recent Mock Interviews</h2>
        </div>

        <Table>
            <Table.Head>
                <Table.Tr>
                    {['Role / Position', 'Type', 'Interviewer', 'Score', 'Feedback', 'Date'].map((h) => (
                        <Table.Th key={h}>{h}</Table.Th>
                    ))}
                </Table.Tr>
            </Table.Head>
            <Table.Body>
                {RECENT_INTERVIEWS.map((row) => (
                    <Table.Tr key={row.id}>
                        <Table.Td>
                            <span className="text-xs font-semibold text-gray-200">{row.role}</span>
                        </Table.Td>
                        <Table.Td>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${TYPE_PILL[row.type] || TYPE_PILL.Technical}`}>
                                {row.type}
                            </span>
                        </Table.Td>
                        <Table.Td>
                            <span className="text-xs text-gray-400">{row.interviewer}</span>
                        </Table.Td>
                        <Table.Td>
                            <ScoreCell score={row.score} />
                        </Table.Td>
                        <Table.Td>
                            <span className="text-xs text-gray-500 italic">{row.feedback}</span>
                        </Table.Td>
                        <Table.Td>
                            <span className="text-xs text-gray-600">{row.date}</span>
                        </Table.Td>
                    </Table.Tr>
                ))}
            </Table.Body>
        </Table>

        <div className="px-4 py-3 border-t border-dark-700/60 flex justify-center">
            <Link to="/mock-interviews/history"
                className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
                View All Interviews →
            </Link>
        </div>
    </Card>
);

export default RecentInterviewsTable;
