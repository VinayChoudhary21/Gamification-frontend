import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import { RECENT_SUBMISSIONS, DIFFICULTY_PILL } from '../services/sqlArenaData';

const StatusBadge = ({ status }) => (
    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
        {status}
    </span>
);

const RecentSubmissions = () => (
    <Card padding={false}>
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-dark-700/60">
            <h2 className="text-sm font-bold text-white">Recent Submissions</h2>
        </div>

        <Table>
            <Table.Head>
                <Table.Tr>
                    {['Problem', 'Difficulty', 'Score', 'Accuracy', 'Time', 'Submitted On', 'Status'].map((h) => (
                        <Table.Th key={h}>{h}</Table.Th>
                    ))}
                </Table.Tr>
            </Table.Head>
            <Table.Body>
                {RECENT_SUBMISSIONS.map((row) => (
                    <Table.Tr key={row.id}>
                        <Table.Td><span className="text-gray-200 text-xs font-medium">{row.problem}</span></Table.Td>
                        <Table.Td>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${DIFFICULTY_PILL[row.difficulty]}`}>
                                {row.difficulty}
                            </span>
                        </Table.Td>
                        <Table.Td><span className="text-white font-semibold text-xs">{row.score}</span></Table.Td>
                        <Table.Td><span className="text-emerald-400 font-bold text-xs">{row.accuracy}</span></Table.Td>
                        <Table.Td><span className="text-gray-400 text-xs">{row.time}</span></Table.Td>
                        <Table.Td><span className="text-gray-500 text-xs">{row.submittedOn}</span></Table.Td>
                        <Table.Td><StatusBadge status={row.status} /></Table.Td>
                    </Table.Tr>
                ))}
            </Table.Body>
        </Table>

        <div className="px-4 py-3 border-t border-dark-700/60 flex justify-center">
            <Link to="/sql-arena/submissions" className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
                View All Submissions →
            </Link>
        </div>
    </Card>
);

export default RecentSubmissions;
