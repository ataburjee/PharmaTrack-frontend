import { motion } from "framer-motion";
import { PieChart, Pie, Tooltip, Legend, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#3B82F6", "#06B6D4", "#F97316"];

export default function CategoryChart({ medicines }) {
  const categoryData = medicines.reduce((acc, m) => {
    const cat = m.category || "Others";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(categoryData).map(([name, value]) => ({ name, value }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white/70 rounded-3xl border border-gray-100 p-6 shadow"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">📊 Category Distribution</h3>
        <button className="text-sm px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
          View Details
        </button>
      </div>

      <div style={{ height: 300 }}>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={110}
                labelLine={false}
                label={({ name, percent }) => `${name} (${Math.round(percent * 100)}%)`}
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-48 flex items-center justify-center text-gray-400 italic">
            No data available
          </div>
        )}
      </div>
    </motion.div>
  );
}
