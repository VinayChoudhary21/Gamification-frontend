import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { SKILL_PROGRESS } from '../services/dashboardData';
import { CodingIcon, SqlIcon, BrainGymIcon, DebugHeroIcon, AptitudeIcon } from '../../../components/ui/SkillIcons';

const ICONS = {
    code: CodingIcon,
    database: SqlIcon,
    brain: BrainGymIcon,
    lightbulb: AptitudeIcon,
    bug: DebugHeroIcon,
};

const PROGRESS_COLORS = {
    primary: 'success',
    info: 'info',
    success: 'pink',
    warning: 'warning',
    danger: 'primary',
};

const SkillProgress = () => {
    return (
        <Card padding={false} className="shadow-none border border-slate-100/80 bg-white w-full h-full flex flex-col justify-between p-3 min-w-0">
            <div className="flex items-center justify-between pb-1 mb-1">
                <h2 className="text-[10px] font-extrabold text-[#1D1D42] tracking-wide">Skill Progress</h2>
                <Link to="/skills" className="text-[9px] text-primary-500 hover:text-primary-600 font-bold">
                    View All
                </Link>
            </div>

            <div className="flex-1 flex flex-col justify-between py-1">
                {SKILL_PROGRESS.map((skill) => {
                    const Icon = ICONS[skill.icon] || CodingIcon;
                    const progressColor = PROGRESS_COLORS[skill.color] || 'primary';

                    return (
                        <div key={skill.id} className="flex items-center gap-2">
                            <Icon className="w-7 h-7 rounded-lg flex-shrink-0 select-none shadow-sm" />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1 leading-none">
                                    <span className="text-[10px] font-bold text-[#1D1D42] truncate">{skill.name}</span>
                                    <span className="text-[10px] font-black text-[#1D1D42] ml-2 flex-shrink-0">{skill.percent}%</span>
                                </div>
                                <ProgressBar value={skill.percent} max={100} size="xs" color={progressColor} />
                            </div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default SkillProgress;
