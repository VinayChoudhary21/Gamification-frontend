import { useState } from 'react';
import { QUICK_PROMPTS } from '../services/aiCoachData';
import { FaPaperPlane } from 'react-icons/fa';

const AIChatInput = () => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        // Ready for API integration
        setMessage('');
    };

    const handleQuickPrompt = (label) => setMessage(label);

    return (
        <div>
            {/* Input */}
            <form onSubmit={handleSubmit} className="relative flex items-center mb-3">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask me anything..."
                    aria-label="Ask AI Coach"
                    className="w-full bg-dark-900/80 border border-dark-700 rounded-xl py-3 pl-4 pr-14 text-sm text-gray-200
                     placeholder-gray-600 focus:outline-none focus:border-primary-500 transition-colors"
                />
                <button
                    type="submit"
                    aria-label="Send message"
                    className="absolute right-2 w-9 h-9 gradient-primary rounded-xl flex items-center justify-center
                     hover:opacity-90 transition-opacity glow-primary"
                >
                    <FaPaperPlane className="w-3.5 h-3.5 text-white" />
                </button>
            </form>

            {/* Quick prompts */}
            <div className="flex items-center gap-2 flex-wrap">
                {QUICK_PROMPTS.map((p) => (
                    <button
                        key={p.id}
                        onClick={() => handleQuickPrompt(p.label)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-800 border border-dark-700 rounded-lg
                       text-xs text-gray-400 hover:border-primary-500/50 hover:text-primary-400
                       hover:bg-primary-500/5 transition-all"
                    >
                        <span aria-hidden="true">{p.icon}</span>
                        {p.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default AIChatInput;
