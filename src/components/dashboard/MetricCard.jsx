import { motion } from "framer-motion";
import { FiTrendingUp, FiTrendingDown } from "react-icons/fi";

export default function MetricCard({ title, value, trend, type }) {
  const gradientMap = {
    indigo: "from-indigo-500 to-blue-400",
    amber: "from-yellow-400 to-orange-400",
    red: "from-red-500 to-rose-400",
    green: "from-green-500 to-emerald-400",
  };

  const TrendIcon =
    trend > 0 ? (
      <FiTrendingUp className="text-green-300" />
    ) : trend < 0 ? (
      <FiTrendingDown className="text-red-300" />
    ) : null;

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      className={`p-5 rounded-2xl text-white shadow-md bg-gradient-to-r ${gradientMap[type]} relative overflow-hidden`}
    >
      <div className="absolute inset-0 opacity-10 bg-white blur-2xl" />
      <div className="flex items-center justify-between relative z-10">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <h2 className="text-3xl font-semibold">{value}</h2>
          {trend !== 0 && (
            <div className="text-xs flex items-center gap-1 mt-1">
              {TrendIcon} {Math.abs(trend)}% this month
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
