import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { RESUME_PREVIEW } from '../services/resumeBuilderData';
import { FaEye, FaDownload, FaShareAlt, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const ResumePreviewSheet = () => {
    const p = RESUME_PREVIEW;

    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Resume Preview</h2>
                <a href="#change-template" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    Change Template
                </a>
            </div>

            {/* Paper Sheet Preview container */}
            <div className="bg-white rounded-xl shadow-2xl text-slate-800 font-sans p-5 border border-dark-700/10 flex flex-col gap-4 overflow-hidden">
                {/* Header Banner - Deep Blue */}
                <div className="bg-[#0b132b] text-white -mx-5 -mt-5 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div>
                        <h3 className="text-base font-extrabold tracking-tight">{p.name}</h3>
                        <p className="text-xs text-primary-300 font-semibold">{p.title}</p>
                    </div>

                    {/* Contact details */}
                    <div className="text-[9px] text-gray-300 space-y-0.5">
                        <div className="flex items-center gap-1.5">
                            <FaEnvelope className="w-2.5 h-2.5 text-primary-400" />
                            <span>{p.contact.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <FaPhoneAlt className="w-2.5 h-2.5 text-primary-400" />
                            <span>{p.contact.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <FaMapMarkerAlt className="w-2.5 h-2.5 text-primary-400" />
                            <span>{p.contact.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 pt-0.5">
                            <FaLinkedin className="w-2.5 h-2.5 text-primary-400" />
                            <span className="truncate">{p.contact.linkedin}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <FaGithub className="w-2.5 h-2.5 text-primary-400" />
                            <span className="truncate">{p.contact.github}</span>
                        </div>
                    </div>
                </div>

                {/* Professional Summary */}
                <div className="space-y-1.5">
                    <h4 className="text-[10px] font-extrabold text-[#0b132b] uppercase tracking-wider border-b border-gray-200 pb-0.5">
                        Professional Summary
                    </h4>
                    <p className="text-[9px] text-slate-600 leading-relaxed font-medium">
                        {p.summary}
                    </p>
                </div>

                {/* Experience */}
                <div className="space-y-2">
                    <h4 className="text-[10px] font-extrabold text-[#0b132b] uppercase tracking-wider border-b border-gray-200 pb-0.5">
                        Experience
                    </h4>
                    <div className="space-y-1.5">
                        <div className="flex justify-between items-start text-[9px] font-bold">
                            <div>
                                <span className="text-slate-800">{p.experience.role}</span>
                                <span className="text-gray-400 font-medium ml-1">| {p.experience.company}</span>
                            </div>
                            <span className="text-slate-500 font-medium text-[8px]">{p.experience.period}</span>
                        </div>
                        <ul className="list-disc pl-3.5 text-[8.5px] text-slate-600 space-y-0.5 font-medium leading-relaxed">
                            {p.experience.achievements.map((ach, idx) => (
                                <li key={idx}>{ach}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Education */}
                <div className="space-y-1.5">
                    <h4 className="text-[10px] font-extrabold text-[#0b132b] uppercase tracking-wider border-b border-gray-200 pb-0.5">
                        Education
                    </h4>
                    <div className="flex justify-between items-start text-[9px] font-bold">
                        <div>
                            <span className="text-slate-800">{p.education.degree}</span>
                            <div className="text-gray-500 font-medium text-[8.5px] mt-0.5">{p.education.school}</div>
                            <div className="text-primary-600 font-semibold text-[8px] mt-0.5">{p.education.details}</div>
                        </div>
                        <span className="text-slate-500 font-medium text-[8px]">{p.education.period}</span>
                    </div>
                </div>

                {/* Skills */}
                <div className="space-y-1.5">
                    <h4 className="text-[10px] font-extrabold text-[#0b132b] uppercase tracking-wider border-b border-gray-200 pb-0.5">
                        Skills
                    </h4>
                    <div className="flex flex-wrap gap-1">
                        {p.skills.map((skill) => (
                            <span
                                key={skill}
                                className="bg-slate-100 text-slate-700 text-[8px] font-bold px-1.5 py-0.5 rounded border border-slate-200"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Projects */}
                <div className="space-y-1.5">
                    <h4 className="text-[10px] font-extrabold text-[#0b132b] uppercase tracking-wider border-b border-gray-200 pb-0.5">
                        Projects
                    </h4>
                    <div className="text-[9px] font-medium leading-normal">
                        <span className="font-bold text-slate-800">{p.projects.name}</span>
                        <p className="text-[8.5px] text-slate-600 mt-0.5">{p.projects.desc}</p>
                        <p className="text-[8px] text-primary-600 font-semibold mt-1">Tech: {p.projects.tech}</p>
                    </div>
                </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="grid grid-cols-3 gap-2 mt-2">
                <Button variant="outline" size="sm" leftIcon={<FaEye className="w-3.5 h-3.5" />} className="text-[10px] py-2 border-dark-600 text-gray-300 font-semibold">
                    Preview Fullscreen
                </Button>
                <Button variant="outline" size="sm" leftIcon={<FaDownload className="w-3.5 h-3.5" />} className="text-[10px] py-2 border-dark-600 text-gray-300 font-semibold">
                    Download PDF
                </Button>
                <Button variant="outline" size="sm" leftIcon={<FaShareAlt className="w-3.5 h-3.5" />} className="text-[10px] py-2 border-dark-600 text-gray-300 font-semibold">
                    Share Resume
                </Button>
            </div>
        </Card>
    );
};

export default ResumePreviewSheet;
