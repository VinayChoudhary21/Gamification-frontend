import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { CONNECTED_ACCOUNTS } from '../services/settingsData';
import { FaGoogle, FaGithub, FaLinkedin, FaMicrosoft } from 'react-icons/fa';

const BRAND_ICONS = {
    google: <FaGoogle className="w-3.5 h-3.5 text-red-400" />,
    github: <FaGithub className="w-3.5 h-3.5 text-white" />,
    linkedin: <FaLinkedin className="w-3.5 h-3.5 text-blue-400" />,
    microsoft: <FaMicrosoft className="w-3.5 h-3.5 text-sky-400" />,
};

const ConnectedAccountsList = () => {
    const [accounts, setAccounts] = useState(CONNECTED_ACCOUNTS);

    const toggleConnect = (id) => {
        setAccounts((prev) =>
            prev.map((acc) => {
                if (acc.id === id) {
                    const isConnected = !acc.isConnected;
                    return {
                        ...acc,
                        isConnected,
                        status: isConnected ? 'Connected' : 'Not Connected',
                    };
                }
                return acc;
            })
        );
    };

    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div>
                <h3 className="text-sm font-bold text-white">Connected Accounts</h3>
                <p className="text-[10px] text-gray-500 font-medium">Manage your connected third-party accounts.</p>
            </div>

            {/* List */}
            <div className="space-y-3.5 py-1">
                {accounts.map((acc) => {
                    const isConnected = acc.isConnected;
                    const icon = BRAND_ICONS[acc.id] || <FaGoogle className="w-3.5 h-3.5" />;

                    return (
                        <div key={acc.id} className="flex items-center justify-between gap-4">
                            {/* Brand Icon and status */}
                            <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-7 h-7 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0">
                                    {icon}
                                </div>
                                <div className="min-w-0">
                                    <h4 className="text-xs font-bold text-white leading-tight truncate">{acc.name}</h4>
                                    <span className={`text-[9px] font-bold mt-0.5 block ${isConnected ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {acc.status}
                                    </span>
                                </div>
                            </div>

                            {/* Connect/Disconnect action button */}
                            <Button
                                variant={isConnected ? 'outline' : 'primary'}
                                size="xs"
                                onClick={() => toggleConnect(acc.id)}
                                className={`px-4 py-1.5 font-bold rounded-lg flex-shrink-0 text-[10px]
                                    ${isConnected
                                        ? 'border-dark-600 hover:border-dark-500 text-gray-400 hover:text-white'
                                        : 'shadow-md shadow-primary-500/10'
                                    }`}
                            >
                                {isConnected ? 'Disconnect' : 'Connect'}
                            </Button>
                        </div>
                    );
                })}
            </div>

            {/* Bottom Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="w-full py-2 text-[10px] font-bold">
                    Manage All Connections
                </Button>
            </div>
        </Card>
    );
};

export default ConnectedAccountsList;
