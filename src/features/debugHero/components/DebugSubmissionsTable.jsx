import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import { DEBUG_SUBMISSIONS } from '../services/debugHeroData';

const StatusBadge = ({ status }) => {
    const isSolved = status === 'Solved';
    return (
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${isSolved
                ? 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
                : 'text-amber-400 bg-amber-500/15 border-amber-500/30'
            }`}>
            {status}
        </span>
    );
};

const DebugSubmissionsTable = () => (
    <Card padding={false}>
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-dark-700/60">
            <h2 className="text-sm font-bold text-white">Recent Debug Submissions</h2>
        </div>

        <Table>
            <Table.Head>
                <Table.Tr>
                    {['Challenge', 'Language', 'Bugs Found', 'Score', 'Status', 'Submitted On'].map((h) => (
                        <Table.Th key={h}>{h}</Table.Th>
                    ))}
                </Table.Tr>
            </Table.Head>
            <Table.Body>
                {DEBUG_SUBMISSIONS.map((row) => (
                    <Table.Tr key={row.id}>
                        <Table.Td><span className="text-gray-200 text-xs font-medium">{row.challenge}</span></Table.Td>
                        <Table.Td>
                            <div className="flex items-center gap-1.5">
                                <span className="text-sm">{row.langIcon}</span>
                                <span className="text-xs text-gray-300">{row.language}</span>
                            </div>
                        </Table.Td>
                        <Table.Td><span className="text-xs font-bold text-white">{row.bugsFound}</span></Table.Td>
                        <Table.Td><span className="text-xs font-semibold text-white">{row.score}</span></Table.Td>
                        <Table.Td><StatusBadge status={row.status} /></Table.Td>
                        <Table.Td><span className="text-xs text-gray-500">{row.submittedOn}</span></Table.Td>
                    </Table.Tr>
                ))}
            </Table.Body>
        </Table>

        <div className="px-4 py-3 border-t border-dark-700/60 flex justify-center">
            <Link to="/debug-hero/submissions" className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
                View All Submissions →
            </Link>
        </div>
    </Card>
);

export default DebugSubmissionsTable;
