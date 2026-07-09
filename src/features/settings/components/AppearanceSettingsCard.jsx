import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { ToggleSwitch } from './NotificationPreferences';
import { DEFAULT_APPEARANCE } from '../services/settingsData';
import { FaSun, FaPalette, FaTextHeight } from 'react-icons/fa';

const AppearanceSettingsCard = () => {
    const [appearance, setAppearance] = useState(DEFAULT_APPEARANCE);

    const toggleCompact = () => {
        setAppearance((prev) => ({ ...prev, compactMode: !prev.compactMode }));
    };

    const handleChange = (key, val) => {
        setAppearance((prev) => ({ ...prev, [key]: val }));
    };

    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div>
                <h3 className="text-sm font-bold text-white">Appearance Settings</h3>
                <p className="text-[10px] text-gray-500 font-medium">Customize how the application looks for you.</p>
            </div>

            {/* Config Fields */}
            <div className="space-y-3.5 py-1">
                {/* Theme Mode */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 min-w-0">
                        <FaSun className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                        <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white leading-tight">Theme Mode</h4>
                            <p className="text-[9px] text-gray-500 font-semibold truncate">Choose your preferred theme</p>
                        </div>
                    </div>
                    <select
                        value={appearance.themeMode}
                        onChange={(e) => handleChange('themeMode', e.target.value)}
                        className="bg-dark-900 border border-dark-700/60 rounded-xl px-2 py-1.5 text-[10px] text-white focus:outline-none focus:border-primary-500 font-bold w-24 text-right cursor-pointer"
                    >
                        <option value="Light">Light</option>
                        <option value="Dark">Dark</option>
                        <option value="System">System</option>
                    </select>
                </div>

                {/* Primary Color */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 min-w-0">
                        <FaPalette className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                        <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white leading-tight">Primary Color</h4>
                            <p className="text-[9px] text-gray-500 font-semibold truncate">Choose your primary color</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Little purple box indicators representation */}
                        <div className="w-3.5 h-3.5 rounded bg-primary-500 flex-shrink-0" />
                        <select
                            value={appearance.primaryColor}
                            onChange={(e) => handleChange('primaryColor', e.target.value)}
                            className="bg-dark-900 border border-dark-700/60 rounded-xl px-2 py-1.5 text-[10px] text-white focus:outline-none focus:border-primary-500 font-bold w-24 text-right cursor-pointer"
                        >
                            <option value="Purple">Purple</option>
                            <option value="Blue">Blue</option>
                            <option value="Green">Green</option>
                            <option value="Orange">Orange</option>
                        </select>
                    </div>
                </div>

                {/* Font Size */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 min-w-0">
                        <FaTextHeight className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                        <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white leading-tight">Font Size</h4>
                            <p className="text-[9px] text-gray-500 font-semibold truncate">Adjust font size for better readability</p>
                        </div>
                    </div>
                    <select
                        value={appearance.fontSize}
                        onChange={(e) => handleChange('fontSize', e.target.value)}
                        className="bg-dark-900 border border-dark-700/60 rounded-xl px-2 py-1.5 text-[10px] text-white focus:outline-none focus:border-primary-500 font-bold w-24 text-right cursor-pointer"
                    >
                        <option value="Small">Small</option>
                        <option value="Medium">Medium</option>
                        <option value="Large">Large</option>
                    </select>
                </div>

                {/* Compact Mode switch */}
                <div className="flex items-center justify-between gap-4 pt-1">
                    <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white">Compact Mode</h4>
                        <p className="text-[9px] text-gray-500 font-semibold truncate mt-0.5">Show more content in less space</p>
                    </div>
                    <ToggleSwitch checked={appearance.compactMode} onChange={toggleCompact} />
                </div>
            </div>

            {/* Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="w-full py-2 text-[10px] font-bold">
                    Preview Changes
                </Button>
            </div>
        </Card>
    );
};

export default AppearanceSettingsCard;
