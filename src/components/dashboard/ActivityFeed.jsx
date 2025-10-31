import { motion } from "framer-motion";
import {
  FiActivity,
  FiPlusCircle,
  FiPackage,
  FiTrendingUp,
  FiCheckCircle,
} from "react-icons/fi";

export default function ActivityFeed({ medicines = [] }) {
  // Mock or derived activity feed
  const activities = medicines.slice(-5).map((m, index) => ({
    id: index,
    type: index % 2 === 0 ? "added" : "restocked",
    medicine: m.name,
    quantity: m.quantity,
    time: new Date(m.createdAt || Date.now() - index * 3600000).toLocaleString(
      "en-IN",
      { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" }
    ),
  }));

  const getIcon = (type) => {
    switch (type) {
      case "added":
        return <FiPlusCircle className="text-green-500" />;
      case "restocked":
        return <FiTrendingUp className="text-blue-500" />;
      case "checked":
        return <FiCheckCircle className="text-emerald-500" />;
      default:
        return <FiPackage className="text-gray-500" />;
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl shadow-md p-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <FiActivity className="text-indigo-500" />
          Activity Feed
        </h2>
        <span className="text-sm text-gray-400">{activities.length} recent</span>
      </div>

      {/* Activity List */}
      {activities.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-3">
          No recent activity yet.
        </p>
      ) : (
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
          {activities.map((activity, i) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-indigo-50 transition"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-gray-50">
                  {getIcon(activity.type)}
                </div>
                <div>
                  <p className="font-medium text-gray-700">
                    {activity.type === "added"
                      ? `Added ${activity.medicine}`
                      : `Restocked ${activity.medicine}`}
                  </p>
                  <p className="text-xs text-gray-500">
                    Quantity: {activity.quantity}
                  </p>
                </div>
              </div>
              <span className="text-xs text-gray-400">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
