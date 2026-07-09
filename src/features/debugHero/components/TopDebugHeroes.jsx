import Card from '../../../components/ui/Card/Card';
import Avatar from '../../../components/ui/Avatar/Avatar';
import Badge from '../../../components/ui/Badge/Badge';
import { TOP_DEBUG_HEROES } from '../services/debugHeroData';

const MEDAL = { 1: '🥇', 2: '🥈', 3: '🥉' };

const HeroRow = ({ hero }) => (
    <div className={`flex items-center gap-3 py-2.5 border-b border-dark-700/40 last:border-0 rounded-xl px-2 transition-colors ${hero.isYou ? 'bg-primary-500/10' : 'hover:bg-dark-700/30'
        }`}>
        {/* Rank */}
        <div className="w-6 text-center flex-shrink-0">
            {MEDAL[hero.rank] ? (
                <span className="text-base">{MEDAL[hero.rank]}</span>
            ) : (
                <span className="text-xs font-bold text-gray-500">{hero.rank}</span>
            )}
        </div>

        {/* Avatar */}
        <Avatar name={hero.name} size="sm" className="flex-shrink-0" />

        {/* Info */}
        <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
                <span className={`text-xs font-semibold truncate ${hero.isYou ? 'text-primary-400' : 'text-white'}`}>
                    {hero.name}
                </span>
                {hero.isYou && <Badge variant="primary" size="xs">You</Badge>}
            </div>
            <p className="text-[10px] text-gray-600">Level {hero.level}</p>
        </div>

        {/* Points */}
        <div className="flex items-center gap-1 flex-shrink-0">
            <span className="text-sm text-primary-400">🛡️</span>
            <span className="text-xs font-bold text-white">{hero.points}</span>
        </div>
    </div>
);

const TopDebugHeroes = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Top Debug Heroes</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">View All →</button>
        </div>
        <div>
            {TOP_DEBUG_HEROES.map((hero) => (
                <HeroRow key={hero.rank} hero={hero} />
            ))}
        </div>
    </Card>
);

export default TopDebugHeroes;
