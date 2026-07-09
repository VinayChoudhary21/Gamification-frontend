import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { DEFAULT_PROFILE } from '../services/settingsData';
import { FaEdit, FaCamera, FaEnvelope, FaPhoneAlt, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const ProfileSettingsForm = () => {
    const [profile, setProfile] = useState(DEFAULT_PROFILE);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-700/40 pb-3">
                <div>
                    <h3 className="text-sm font-bold text-white">Profile Settings</h3>
                    <p className="text-[10px] text-gray-500 font-medium">Update your personal information and profile details.</p>
                </div>
                <Button variant="secondary" size="xs" leftIcon={<FaEdit className="w-3 h-3" />} className="text-[10px] py-1.5 font-bold">
                    Edit Profile
                </Button>
            </div>

            {/* Avatar Photo upload block */}
            <div className="flex items-center gap-4 py-2">
                <div className="relative">
                    <img
                        src={profile.avatarUrl}
                        alt="Profile Avatar"
                        className="w-16 h-16 rounded-full object-cover border-2 border-primary-500/20"
                    />
                    <button
                        aria-label="Upload avatar picture"
                        className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center text-white border-2 border-[#0c101f] transition-colors"
                    >
                        <FaCamera className="w-2.5 h-2.5" />
                    </button>
                </div>
                <div>
                    <h4 className="text-xs font-bold text-white">{profile.fullName}</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">PNG, JPG or JPEG. Max 2MB.</p>
                </div>
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1">
                    <label htmlFor="fullName" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Full Name</label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={profile.fullName}
                        onChange={handleChange}
                        className="w-full bg-dark-900 border border-dark-700/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 font-medium"
                    />
                </div>

                {/* Username */}
                <div className="space-y-1">
                    <label htmlFor="username" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Username</label>
                    <div className="relative flex items-center">
                        <span className="absolute left-3 text-gray-500 text-xs">@</span>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={profile.username}
                            onChange={handleChange}
                            className="w-full bg-dark-900 border border-dark-700/60 rounded-xl pl-7 pr-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 font-medium"
                        />
                    </div>
                </div>

                {/* Email */}
                <div className="space-y-1">
                    <label htmlFor="email" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Email Address</label>
                    <div className="relative flex items-center">
                        <FaEnvelope className="absolute left-3.5 text-gray-500 w-3 h-3" />
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                            className="w-full bg-dark-900 border border-dark-700/60 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 font-medium"
                        />
                    </div>
                </div>

                {/* Phone */}
                <div className="space-y-1">
                    <label htmlFor="phone" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Phone Number</label>
                    <div className="relative flex items-center">
                        <FaPhoneAlt className="absolute left-3.5 text-gray-500 w-3 h-3" />
                        <input
                            type="text"
                            id="phone"
                            name="phone"
                            value={profile.phone}
                            onChange={handleChange}
                            className="w-full bg-dark-900 border border-dark-700/60 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 font-medium"
                        />
                    </div>
                </div>
            </div>

            {/* Bio textarea */}
            <div className="space-y-1">
                <label htmlFor="bio" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Bio</label>
                <textarea
                    id="bio"
                    name="bio"
                    value={profile.bio}
                    onChange={handleChange}
                    rows="2"
                    className="w-full bg-dark-900 border border-dark-700/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 font-medium resize-none"
                />
            </div>

            {/* DOB, Gender, Location */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* DOB */}
                <div className="space-y-1">
                    <label htmlFor="dob" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Date of Birth</label>
                    <div className="relative flex items-center">
                        <FaCalendarAlt className="absolute left-3.5 text-gray-500 w-3.5 h-3.5" />
                        <input
                            type="text"
                            id="dob"
                            name="dob"
                            value={profile.dob}
                            onChange={handleChange}
                            className="w-full bg-dark-900 border border-dark-700/60 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 font-medium"
                        />
                    </div>
                </div>

                {/* Gender */}
                <div className="space-y-1">
                    <label htmlFor="gender" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Gender</label>
                    <select
                        id="gender"
                        name="gender"
                        value={profile.gender}
                        onChange={handleChange}
                        className="w-full bg-dark-900 border border-dark-700/60 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-primary-500 font-medium"
                    >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* Location */}
                <div className="space-y-1">
                    <label htmlFor="location" className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Location</label>
                    <div className="relative flex items-center">
                        <FaMapMarkerAlt className="absolute left-3.5 text-gray-500 w-3.5 h-3.5" />
                        <input
                            type="text"
                            id="location"
                            name="location"
                            value={profile.location}
                            onChange={handleChange}
                            className="w-full bg-dark-900 border border-dark-700/60 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 font-medium"
                        />
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default ProfileSettingsForm;
