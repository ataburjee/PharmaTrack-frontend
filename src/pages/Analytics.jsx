import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  FiTrendingUp,
  FiShoppingCart,
  FiDollarSign,
  FiAlertTriangle,
  FiActivity,
  FiBarChart2,
} from "react-icons/fi";

export default function Analytics() {
  const salesData = [
    { month: "Jan", sales: 240 },
    { month: "Feb", sales: 320 },
    { month: "Mar", sales: 180 },
    { month: "Apr", sales: 400 },
    { month: "May", sales: 380 },
    { month: "Jun", sales: 460 },
  ];

  const stockData = [
    { name: "In Stock", value: 72 },
    { name: "Low Stock", value: 18 },
    { name: "Out of Stock", value: 10 },
  ];

  const COLORS = ["#3b82f6", "#facc15", "#ef4444"];

  const metricCards = [
    {
      title: "Total Sales",
      value: "₹84,500",
      icon: <FiShoppingCart className="text-blue-500" size={22} />,
      change: "+8.2%",
      color: "bg-blue-200",
    },
    {
      title: "Revenue",
      value: "₹2.3L",
      icon: <FiDollarSign className="text-green-500" size={22} />,
      change: "+5.6%",
      color: "bg-green-200",
    },
    {
      title: "Low Stock Items",
      value: "4",
      icon: <FiAlertTriangle className="text-yellow-500" size={22} />,
      change: "⚠ Needs Restock",
      color: "bg-yellow-100",
    },
    {
      title: "Active Medicines",
      value: "22",
      icon: <FiActivity className="text-indigo-500" size={22} />,
      change: "+2 new",
      color: "bg-teal-200",
    },
  ];

  return (
    <div className="px-6 py-3 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Header */}
      <h1 className="flex items-center gap-2 text-3xl font-bold">
          <FiBarChart2 className="text-blue-600" />
          <span className="bg-blue-500 bg-clip-text text-transparent">
            Analytics Dashboard
          </span>
        </h1>
      <p className="text-gray-600 mb-6">
        Gain insights into your pharmacy performance and stock health.
      </p>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metricCards.map((card, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -3 }}
            className={`p-4 rounded-xl shadow-sm hover:shadow-md transition border ${card.color}`}
          >
            <div className="flex items-center justify-between">
              <div className="p-2 bg-white rounded-lg shadow-sm">{card.icon}</div>
              <span className="text-sm text-gray-500">{card.change}</span>
            </div>
            <h3 className="text-gray-600 text-sm mt-3">{card.title}</h3>
            <p className="text-xl font-semibold text-gray-900">{card.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Overview */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FiTrendingUp className="text-blue-500" /> Sales Overview
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Stock Distribution */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FiActivity className="text-indigo-500" /> Stock Distribution
          </h3>
          <div className="flex items-center justify-center h-64">
            <ResponsiveContainer width="80%" height="80%">
              <PieChart>
                <Pie
                  data={stockData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name }) => name}
                >
                  {stockData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Top Selling Medicines */}
      <div className="mt-6 bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
        <h3 className="font-semibold mb-4">Top Selling Medicines</h3>
        <div className="space-y-3">
          <div className="flex justify-between border-b pb-2">
            <span>Paracetamol</span>
            <span className="font-semibold">120 units</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span>Amoxicillin</span>
            <span className="font-semibold">95 units</span>
          </div>
          <div className="flex justify-between">
            <span>Ibuprofen</span>
            <span className="font-semibold">87 units</span>
          </div>
        </div>
      </div>
    </div>
  );
}
