import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { FaShieldAlt, FaExternalLinkAlt } from 'react-icons/fa';

const SecurityPriorityBanner = () => {
    return (
        <Card className="p-4 border border-primary-500/20 bg-gradient-to-r from-primary-950/20 via-indigo-950/15 to-transparent flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-start md:items-center gap-3">
                {/* Shield icon */}
                <div className="w-9 h-9 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center flex-shrink-0 text-primary-400">
                    <FaShieldAlt className="w-4 h-4" />
                </div>

                {/* Subtext info */}
                <div>
                    <h4 className="text-xs font-bold text-white leading-tight">Your security is our priority</h4>
                    <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-tight">
                        We use industry-standard encryption to keep your data safe and secure.
                    </p>
                </div>
            </div>

            {/* Learn More Action Button */}
            <Button
                variant="outline"
                size="xs"
                rightIcon={<FaExternalLinkAlt className="w-2.5 h-2.5" />}
                className="py-2 px-4 border-dark-600 hover:border-dark-500 text-gray-300 font-bold text-[10px] w-full md:w-auto"
            >
                Learn More
            </Button>
        </Card>
    );
};

export default SecurityPriorityBanner;
