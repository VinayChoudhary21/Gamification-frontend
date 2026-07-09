import { Link } from 'react-router-dom';
import { PREP_RESOURCES } from '../services/mockInterviewsData';

const ResourceCard = ({ res }) => (
    <div className="flex-1 min-w-[120px] bg-dark-900/60 border border-dark-700/40 rounded-xl p-3 flex flex-col items-center text-center gap-2 hover:border-dark-600 transition-colors">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${res.iconBg} flex items-center justify-center text-xl`}
            role="img" aria-label={res.title}>
            {res.icon}
        </div>
        <p className="text-xs font-bold text-white leading-tight">{res.title}</p>
        <p className="text-[10px] text-gray-600">{res.count}</p>
        <Link to={res.to}
            className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors mt-auto">
            View
        </Link>
    </div>
);

const PrepResources = () => (
    <div>
        <div className="mb-3">
            <h2 className="text-sm font-bold text-white">Interview Preparation Resources</h2>
            <p className="text-[10px] text-gray-600 mt-0.5">Prepare better for your next interview.</p>
        </div>
        <div className="flex gap-3 flex-wrap">
            {PREP_RESOURCES.map((res) => <ResourceCard key={res.id} res={res} />)}
        </div>
    </div>
);

export default PrepResources;
