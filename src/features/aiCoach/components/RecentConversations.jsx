import Card from '../../../components/ui/Card/Card';
import { RECENT_CONVERSATIONS } from '../services/aiCoachData';
import { FaCommentAlt } from 'react-icons/fa';

const ConversationRow = ({ item }) => (
    <div className="flex items-center gap-3 py-3 border-b border-dark-700/40 last:border-0 hover:bg-dark-700/20 rounded-xl px-2 -mx-2 transition-colors cursor-pointer">
        {/* Icon */}
        <div className="w-8 h-8 rounded-lg bg-primary-500/15 border border-primary-500/25 flex items-center justify-center flex-shrink-0">
            <FaCommentAlt className="w-3.5 h-3.5 text-primary-400" />
        </div>

        {/* Question */}
        <p className="flex-1 text-xs text-gray-300 leading-tight truncate min-w-0">{item.question}</p>

        {/* Tag + time */}
        <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border whitespace-nowrap ${item.tagColor}`}>
                {item.tag}
            </span>
            <span className="text-[10px] text-gray-600 whitespace-nowrap hidden sm:block">{item.time}</span>
        </div>
    </div>
);

const RecentConversations = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Recent Conversations</h2>
            <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                View All
            </button>
        </div>
        <div>
            {RECENT_CONVERSATIONS.map((item) => (
                <ConversationRow key={item.id} item={item} />
            ))}
        </div>
    </Card>
);

export default RecentConversations;
