import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const trendData = [
  { month: "Jan", purchased: 120, sold: 80 },
  { month: "Feb", purchased: 150, sold: 130 },
  { month: "Mar", purchased: 100, sold: 95 },
  { month: "Apr", purchased: 200, sold: 160 },
  { month: "May", purchased: 170, sold: 145 },
];

export default function SalesTrendChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow p-6"
    >
      <h3 className="text-lg font-semibold mb-4">📊 Monthly Sales & Purchase Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="purchased" stroke="#6366F1" strokeWidth={2} />
          <Line type="monotone" dataKey="sold" stroke="#10B981" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
