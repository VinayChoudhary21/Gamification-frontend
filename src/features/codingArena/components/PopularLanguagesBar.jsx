import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { POPULAR_LANGUAGES } from '../services/codingArenaData';
import { FaPython, FaJava, FaJs, FaKeyboard } from 'react-icons/fa';
import { SiCplusplus, SiSharp } from 'react-icons/si';

const getLanguageIcon = (lang) => {
    switch (lang.toLowerCase()) {
        case 'python':
            return <FaPython className="w-3.5 h-3.5 text-[#00b4d8]" />;
        case 'c++':
            return <SiCplusplus className="w-3.5 h-3.5 text-[#5d72ff]" />;
        case 'java':
            return <FaJava className="w-3.5 h-3.5 text-[#f97316]" />;
        case 'javascript':
            return <FaJs className="w-3.5 h-3.5 text-[#f59e0b]" />;
        case 'c#':
            return <SiSharp className="w-3.5 h-3.5 text-[#a855f7]" />;
        default:
            return <FaKeyboard className="w-3.5 h-3.5 text-gray-400" />;
    }
};

const PopularLanguagesBar = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white font-sans">Popular Languages</h2>
            </div>

            {/* Stacked Percentage Bar */}
            <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-dark-700/60 border border-dark-700/20">
                {POPULAR_LANGUAGES.map((lang) => (
                    <div
                        key={lang.name}
                        className={`${lang.color} h-full transition-all duration-500`}
                        style={{ width: `${lang.percentage}%` }}
                        title={`${lang.name}: ${lang.percentage}%`}
                    />
                ))}
            </div>

            {/* Bottom Row: Pills & Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-dark-700/40 pt-3">
                {/* Pills List */}
                <div className="flex flex-wrap items-center gap-2">
                    {POPULAR_LANGUAGES.map((lang) => (
                        <div
                            key={lang.name}
                            className="flex items-center gap-1.5 bg-dark-900/40 border border-dark-700/50 px-2.5 py-1 rounded-xl text-xs"
                        >
                            {getLanguageIcon(lang.name)}
                            <span className="font-semibold text-gray-300">{lang.name}</span>
                            <span className="font-bold text-white">{lang.percentage}%</span>
                        </div>
                    ))}
                </div>

                {/* View Language Stats Button */}
                <Button variant="secondary" size="sm" className="text-xs px-3.5 py-1.5 flex-shrink-0">
                    View Language Stats
                </Button>
            </div>
        </Card>
    );
};

export default PopularLanguagesBar;
