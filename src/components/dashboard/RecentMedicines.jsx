import { motion } from "framer-motion";
import { FiClock, FiPackage, FiArrowRight } from "react-icons/fi";

export default function RecentMedicines({ medicines = [] }) {
  // Sort medicines by createdAt or fallback to latest entries
  const recent = [...medicines]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl shadow-md p-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <FiPackage className="text-indigo-500" />
          Recent Medicines
        </h2>
        <span className="text-sm text-gray-400">{recent.length} new</span>
      </div>

      {/* Medicines List */}
      {recent.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-3">
          No recent medicines added.
        </p>
      ) : (
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
          {recent.map((med, i) => (
            <motion.div
              key={med.id || i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-indigo-50 transition"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-indigo-50">
                  <FiPackage className="text-indigo-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">{med.name}</p>
                  <p className="text-xs text-gray-500">
                    {med.category || "Uncategorized"} • Qty: {med.quantity}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <FiClock />{" "}
                {new Date(med.createdAt || Date.now()).toLocaleDateString(
                  "en-IN",
                  { day: "2-digit", month: "short" }
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Footer */}
      {recent.length > 0 && (
        <div className="flex justify-end mt-4">
          <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            View all <FiArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
