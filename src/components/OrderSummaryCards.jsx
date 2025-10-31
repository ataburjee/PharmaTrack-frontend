import { motion } from "framer-motion";
import { FiTrendingUp, FiPackage, FiClock, FiXCircle } from "react-icons/fi";

export default function OrderSummaryCards({ orders }) {
  const totalOrders = orders.length;
  const totalValue = orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0);
  const pending = orders.filter((o) => o.status === "PENDING").length;
  const cancelled = orders.filter((o) => o.status === "CANCELLED").length;

  const cards = [
    {
      title: "Total Orders",
      value: totalOrders,
      color: "from-blue-500 to-indigo-500",
      icon: <FiPackage />,
    },
    {
      title: "Total Value",
      value: `₹${totalValue.toFixed(2)}`,
      color: "from-emerald-500 to-teal-400",
      icon: <FiTrendingUp />,
    },
    {
      title: "Pending Approvals",
      value: pending,
      color: "from-amber-500 to-yellow-400",
      icon: <FiClock />,
    },
    {
      title: "Cancelled Orders",
      value: cancelled,
      color: "from-rose-500 to-pink-500",
      icon: <FiXCircle />,
    },
  ];

  return (
    <motion.div
      layout
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
    >
      {cards.map((card, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.04 }}
          transition={{ type: "spring", stiffness: 200 }}
          className={`relative overflow-hidden p-6 rounded-2xl shadow-lg bg-gradient-to-br ${card.color} text-white`}
        >
          {/* Subtle overlay glow */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>

          {/* Card content */}
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">{card.title}</p>
              <h2 className="text-3xl font-bold mt-1">{card.value}</h2>
            </div>

            <div className="text-4xl opacity-80">{card.icon}</div>
          </div>

          {/* Subtle bottom gradient line */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30 rounded-t-lg"></div>
        </motion.div>
      ))}
    </motion.div>
  );
}
