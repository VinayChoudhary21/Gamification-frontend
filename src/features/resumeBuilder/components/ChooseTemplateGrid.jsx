// Card not used in this file
import { TEMPLATES } from '../services/resumeBuilderData';
import { FaCheckCircle } from 'react-icons/fa';

const TemplateThumbnail = ({ id }) => {
    // Return a neat miniature CSS wireframe representing the layout style of each template
    switch (id) {
        case 'modern':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded border border-dark-700/50 p-1.5 flex flex-col gap-1 select-none">
                    {/* Header bar colored */}
                    <div className="w-full h-3 bg-indigo-600 rounded-sm flex items-center justify-between px-1">
                        <div className="w-6 h-1 bg-white/60" />
                        <div className="w-3 h-1 bg-white/40" />
                    </div>
                    {/* Text lines */}
                    <div className="w-8 h-1 bg-gray-600 rounded-sm" />
                    <div className="w-full space-y-0.5">
                        <div className="w-full h-1 bg-dark-700/80 rounded-sm" />
                        <div className="w-full h-1 bg-dark-700/80 rounded-sm" />
                        <div className="w-12 h-1 bg-dark-700/80 rounded-sm" />
                    </div>
                    {/* Two column grid */}
                    <div className="grid grid-cols-3 gap-1 pt-1">
                        <div className="col-span-2 space-y-1">
                            <div className="w-6 h-1 bg-gray-600" />
                            <div className="w-full h-1 bg-dark-700" />
                            <div className="w-12 h-1 bg-dark-700" />
                        </div>
                        <div className="space-y-1">
                            <div className="w-6 h-1 bg-gray-600" />
                            <div className="w-8 h-1 bg-dark-700" />
                        </div>
                    </div>
                </div>
            );
        case 'professional':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded border border-dark-700/50 p-1.5 flex flex-col gap-1.5 select-none">
                    {/* Header center-aligned */}
                    <div className="flex flex-col items-center gap-0.5 w-full">
                        <div className="w-10 h-1.5 bg-white/80 rounded-sm" />
                        <div className="w-6 h-1 bg-gray-500 rounded-sm" />
                    </div>
                    {/* Divider line */}
                    <div className="w-full h-[0.5px] bg-dark-600/50" />
                    <div className="space-y-1">
                        <div className="w-8 h-1.5 bg-gray-600" />
                        <div className="w-full h-1 bg-dark-700" />
                        <div className="w-16 h-1 bg-dark-700" />
                    </div>
                    <div className="space-y-1">
                        <div className="w-8 h-1.5 bg-gray-600" />
                        <div className="w-full h-1 bg-dark-700" />
                        <div className="w-12 h-1 bg-dark-700" />
                    </div>
                </div>
            );
        case 'creative':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded border border-dark-700/50 flex select-none overflow-hidden">
                    {/* Side highlight column */}
                    <div className="w-1/3 h-full bg-purple-900/60 p-1.5 space-y-1.5">
                        <div className="w-4 h-4 rounded-full bg-purple-400" />
                        <div className="w-full h-1.5 bg-purple-400/40" />
                        <div className="w-full space-y-0.5">
                            <div className="w-full h-[3px] bg-purple-400/25" />
                            <div className="w-6 h-[3px] bg-purple-400/25" />
                        </div>
                    </div>
                    {/* Right column */}
                    <div className="w-2/3 h-full p-1.5 space-y-2">
                        <div className="w-12 h-1.5 bg-white/70" />
                        <div className="space-y-0.5">
                            <div className="w-full h-[3px] bg-dark-700" />
                            <div className="w-full h-[3px] bg-dark-700" />
                            <div className="w-8 h-[3px] bg-dark-700" />
                        </div>
                        <div className="space-y-0.5">
                            <div className="w-10 h-1 bg-gray-600" />
                            <div className="w-full h-[3px] bg-dark-700" />
                        </div>
                    </div>
                </div>
            );
        case 'minimal':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded border border-dark-700/50 p-2 flex flex-col gap-2 select-none">
                    <div className="w-12 h-2 bg-white/80" />
                    <div className="space-y-1">
                        <div className="w-full h-1 bg-dark-700" />
                        <div className="w-full h-1 bg-dark-700" />
                        <div className="w-2/3 h-1 bg-dark-700" />
                    </div>
                    <div className="space-y-1">
                        <div className="w-full h-1 bg-dark-700" />
                        <div className="w-1/2 h-1 bg-dark-700" />
                    </div>
                </div>
            );
        case 'executive':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded border border-dark-700/50 p-1.5 flex flex-col gap-1.5 select-none">
                    <div className="w-full h-4 bg-dark-800 border-b border-dark-700 p-0.5">
                        <div className="w-10 h-1 bg-amber-400" />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                        <div className="space-y-1">
                            <div className="w-6 h-1 bg-gray-600" />
                            <div className="w-full h-[3px] bg-dark-700" />
                        </div>
                        <div className="space-y-1">
                            <div className="w-6 h-1 bg-gray-600" />
                            <div className="w-full h-[3px] bg-dark-700" />
                        </div>
                    </div>
                    <div className="w-full h-[3px] bg-dark-700" />
                </div>
            );
        default:
            return <div className="w-full h-24 bg-dark-900 border border-dark-700" />;
    }
};

const ChooseTemplateGrid = () => {
    return (
        <div className="space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-white">Choose Template</h2>
                    <p className="text-[10px] text-gray-500 font-medium">Select a template that best represents your professional style.</p>
                </div>
                <a href="#templates" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All Templates &gt;
                </a>
            </div>

            {/* List */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {TEMPLATES.map((tmpl) => {
                    const isSelected = tmpl.checked;

                    return (
                        <div
                            key={tmpl.id}
                            className={`relative cursor-pointer border rounded-2xl p-2.5 flex flex-col gap-2 transition-all duration-200 hover:scale-[1.02] bg-dark-800
                                ${isSelected
                                    ? 'border-primary-500 shadow-md shadow-primary-500/10'
                                    : 'border-dark-700/60 hover:border-dark-600'
                                }`}
                        >
                            {/* Selected overlay */}
                            {isSelected && (
                                <div className="absolute right-2.5 top-2.5 z-20 text-primary-400 bg-[#0f1120] rounded-full">
                                    <FaCheckCircle className="w-4 h-4" />
                                </div>
                            )}

                            {/* Template Preview Illustration */}
                            <TemplateThumbnail id={tmpl.id} />

                            {/* Label */}
                            <div className="text-center">
                                <span className={`text-[10px] font-bold ${isSelected ? 'text-primary-400' : 'text-gray-400'}`}>
                                    {tmpl.label}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ChooseTemplateGrid;
