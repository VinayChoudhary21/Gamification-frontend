import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { DEFAULT_NOTIFICATIONS } from '../services/settingsData';

const ToggleSwitch = ({ checked, onChange }) => (
    <button
        onClick={onChange}
        className={`w-9 h-5 rounded-full flex items-center p-0.5 transition-all duration-200 flex-shrink-0 cursor-pointer focus:outline-none
            ${checked ? 'bg-primary-500' : 'bg-dark-900 border border-dark-700'}`}
    >
        <div
            className={`w-3.5 h-3.5 rounded-full transition-transform duration-200
                ${checked ? 'translate-x-4 bg-white' : 'translate-x-0 bg-gray-600'}`}
        />
    </button>
);

const NotificationPreferences = () => {
    const [notifs, setNotifs] = useState(DEFAULT_NOTIFICATIONS);

    const toggle = (key) => {
        setNotifs((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div>
                <h3 className="text-sm font-bold text-white">Notification Preferences</h3>
                <p className="text-[10px] text-gray-500 font-medium">Choose what notifications you want to receive.</p>
            </div>

            {/* Switch rows */}
            <div className="space-y-4 py-1">
                {/* Email Notifications */}
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white">Email Notifications</h4>
                        <p className="text-[10px] text-gray-500 font-semibold truncate mt-0.5">Receive updates via email</p>
                    </div>
                    <ToggleSwitch checked={notifs.emailNotifications} onChange={() => toggle('emailNotifications')} />
                </div>

                {/* Push Notifications */}
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white">Push Notifications</h4>
                        <p className="text-[10px] text-gray-500 font-semibold truncate mt-0.5">Receive push notifications</p>
                    </div>
                    <ToggleSwitch checked={notifs.pushNotifications} onChange={() => toggle('pushNotifications')} />
                </div>

                {/* Course Updates */}
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white">Course Updates</h4>
                        <p className="text-[10px] text-gray-500 font-semibold truncate mt-0.5">Get notified about course updates</p>
                    </div>
                    <ToggleSwitch checked={notifs.courseUpdates} onChange={() => toggle('courseUpdates')} />
                </div>

                {/* Promotions & Offers */}
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white">Promotions & Offers</h4>
                        <p className="text-[10px] text-gray-500 font-semibold truncate mt-0.5">Receive offers and promotions</p>
                    </div>
                    <ToggleSwitch checked={notifs.promoOffers} onChange={() => toggle('promoOffers')} />
                </div>
            </div>

            {/* Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="w-full py-2 text-[10px] font-bold">
                    Manage All Notifications
                </Button>
            </div>
        </Card>
    );
};

export default NotificationPreferences;
export { ToggleSwitch };
