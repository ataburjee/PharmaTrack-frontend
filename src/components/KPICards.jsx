import { motion } from "framer-motion";
import { FiClock, FiPackage, FiTrendingUp, FiUsers } from "react-icons/fi";

export default function KPICards({ metrics }) {
  const cardData = [
    {
      title: "Total Sales",
      value: metrics.totalSales || "₹42,000",
      icon: <FiTrendingUp />,
      color: "from-indigo-500 via-purple-500 to-pink-500",
      trend: "+12%"
    },
    {
      title: "Total Orders",
      value: metrics.totalOrders || "1,245",
      icon: <FiPackage />,
      color: "from-emerald-500 via-teal-400 to-cyan-400",
      trend: "+8%"
    },
    {
      title: "Pending Deliveries",
      value: metrics.pendingDeliveries || "78",
      icon: <FiClock />,
      color: "from-amber-500 via-yellow-400 to-orange-400",
      trend: "-5%"
    },
    {
      title: "Active Suppliers",
      value: metrics.activeSuppliers || "24",
      icon: <FiUsers />,
      color: "from-pink-500 via-rose-400 to-red-400",
      trend: "+3%"
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {cardData.map((item, idx) => (
        <motion.div
          key={idx}
          whileHover={{ y: -5, scale: 1.02 }}
          className={`p-6 rounded-3xl bg-gradient-to-r ${item.color} text-white shadow-xl flex flex-col justify-between relative overflow-hidden`}
        >
          {/* Trend badge */}
          <span className={`absolute top-3 right-3 px-2 py-1 text-xs font-semibold rounded-full bg-white/30 backdrop-blur-sm`}>
            {item.trend}
          </span>

          <div>
            <p className="text-sm opacity-90">{item.title}</p>
            <h2 className="text-2xl font-bold mt-1">{item.value}</h2>
          </div>
          <div className="text-4xl opacity-70 mt-4">{item.icon}</div>
        </motion.div>
      ))}
    </div>
  );
}
