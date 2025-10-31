import { motion } from "framer-motion";
import { FiPackage, FiUsers, FiBarChart2, FiAlertTriangle } from "react-icons/fi";

const stats = [
  { title: "Total Medicines", value: "420", icon: <FiPackage />, color: "from-blue-500 to-cyan-500" },
  { title: "Suppliers", value: "38", icon: <FiUsers />, color: "from-purple-500 to-pink-500" },
  { title: "Orders", value: "125", icon: <FiBarChart2 />, color: "from-green-500 to-emerald-500" },
  { title: "Expiring Soon", value: "14", icon: <FiAlertTriangle />, color: "from-yellow-400 to-orange-500" },
];

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className={`p-5 rounded-2xl shadow-md bg-gradient-to-r ${s.color} text-white flex items-center gap-4`}
        >
          <div className="text-3xl">{s.icon}</div>
          <div>
            <p className="text-sm opacity-80">{s.title}</p>
            <p className="text-2xl font-semibold">{s.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
