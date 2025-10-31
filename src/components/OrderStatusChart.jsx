import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function OrderStatusChart({ orderStatus, COLORS, dateRange }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 p-6 rounded-3xl shadow-xl overflow-hidden"  
        >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-white text-xl font-bold">Order Status Breakdown</h2>
                {/* Filter placeholder */}
                <select className="bg-white/20 text-white px-3 py-1 rounded-md backdrop-blur-sm">
                    <option>Monthly</option>
                    <option>Weekly</option>
                    <option>Yearly</option>
                </select>
            </div>

            {/* Mini KPIs */}
            <div className="flex gap-4 mb-4">
                {orderStatus.map((item) => (
                    <div key={item.name} className="flex-1 bg-white/20 rounded-xl p-3 text-white backdrop-blur-sm">
                        <p className="text-xs opacity-80">{item.name}</p>
                        <h3 className="font-bold text-lg">{item.value}</h3>
                    </div>
                ))}
            </div>

            {/* Pie Chart */}
            <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={orderStatus}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={0}
                            outerRadius={120}
                            paddingAngle={2}
                            cornerRadius={4} // smooth edges
                            startAngle={90} endAngle={450} // nice circular motion
                            label={({ name, percent }) => `${name} (${Math.round(percent * 100)}%)`}
                        >
                            {orderStatus.map((entry, index) => (
                                <Cell key={index} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
