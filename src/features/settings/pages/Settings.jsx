import { useState } from 'react';
import SettingsOverviewRow from '../components/SettingsOverviewRow';
import SettingsSidebarNav from '../components/SettingsSidebarNav';
import ProfileSettingsForm from '../components/ProfileSettingsForm';
import NotificationPreferences from '../components/NotificationPreferences';
import AppearanceSettingsCard from '../components/AppearanceSettingsCard';
import SecurityChecklist from '../components/SecurityChecklist';
import ConnectedAccountsList from '../components/ConnectedAccountsList';
import SecurityPriorityBanner from '../components/SecurityPriorityBanner';
import { FaCog } from 'react-icons/fa';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <FaCog className="w-6 h-6 text-primary-400" />
                    <span>Settings</span>
                </h1>
                <div className="mt-1">
                    <h2 className="text-sm font-bold text-white">Good Morning, Rahul! 👋</h2>
                    <p className="text-xs text-gray-400 font-medium">
                        Manage your account, preferences and application settings.
                    </p>
                </div>
            </div>

            {/* Top Shortcuts Overview Row */}
            <SettingsOverviewRow />

            {/* Main Config Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_320px] 2xl:grid-cols-[260px_1fr_360px] gap-4 items-start">
                {/* Left Side Tab Navigation */}
                <SettingsSidebarNav activeTab={activeTab} onTabChange={setActiveTab} />

                {/* Center Main Forms / Preferences Area */}
                <div className="space-y-4 min-w-0">
                    {/* Profile details form */}
                    <ProfileSettingsForm />

                    {/* Notification & Appearance cards side-by-side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <NotificationPreferences />
                        <AppearanceSettingsCard />
                    </div>
                </div>

                {/* Right Side Security & Integrations sidebar */}
                <div className="space-y-4">
                    {/* Security items check */}
                    <SecurityChecklist />

                    {/* OAuth Connected accounts */}
                    <ConnectedAccountsList />
                </div>
            </div>

            {/* Bottom Security priority statement banner */}
            <SecurityPriorityBanner />
        </div>
    );
};

export default Settings;
export { SettingsSidebarNav };
