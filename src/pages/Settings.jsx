import { useState } from "react";
import { FiUser, FiBell } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    password: "",
  });

  const [preferences, setPreferences] = useState({
    darkMode: false,
    notifications: true,
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">⚙️ Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Card */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4"
        >
          <div className="flex items-center gap-3">
            <FiUser className="w-6 h-6 text-blue-600" />
            <h2 className="font-semibold text-lg">Profile</h2>
          </div>
          <div className="space-y-3">
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              name="password"
              value={profile.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Save Profile
            </button>
          </div>
        </motion.div>

        {/* Preferences Card */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4"
        >
          <div className="flex items-center gap-3">
            <FiBell className="w-6 h-6 text-yellow-500" />
            <h2 className="font-semibold text-lg">Preferences</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Dark Mode</span>
              <input
                type="checkbox"
                checked={preferences.darkMode}
                onChange={() => setPreferences({ ...preferences, darkMode: !preferences.darkMode })}
                className="w-5 h-5 accent-blue-600"
              />
            </div>
            <div className="flex justify-between items-center">
              <span>Notifications</span>
              <input
                type="checkbox"
                checked={preferences.notifications}
                onChange={() => setPreferences({ ...preferences, notifications: !preferences.notifications })}
                className="w-5 h-5 accent-blue-600"
              />
            </div>  
          </div>
        </motion.div>
      </div>
    </div>
  );
}
