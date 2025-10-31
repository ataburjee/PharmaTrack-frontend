import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function TopMedicinesChart({ data }) {
    // Calculate mini KPIs
    const totalSales = data.reduce((sum, med) => sum + med.sales, 0);
    const bestMedicine = data.reduce((prev, curr) => (curr.sales > prev.sales ? curr : prev), data[0]);

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 p-6 rounded-3xl shadow-xl overflow-hidden"
        >
            {/* Header with KPIs */}
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-white text-xl font-bold">Top Selling Medicines</h2>
                    <p className="text-indigo-200 text-sm mt-1">This Month Overview</p>
                </div>
            </div>

            {/* Mini KPIs */}
            <div className="flex gap-4 mb-4">
                <div className="flex-1 bg-white/20 rounded-xl p-3 text-white backdrop-blur-sm">
                    <p className="text-xs opacity-80">Total Sales</p>
                    <h3 className="font-bold text-lg">{totalSales}</h3>
                </div>
                <div className="flex-1 bg-white/20 rounded-xl p-3 text-white backdrop-blur-sm">
                    <p className="text-xs opacity-80">Best Seller</p>
                    <h3 className="font-bold text-lg">{bestMedicine.name}</h3>
                </div>
                <div className="flex-1 bg-white/20 rounded-xl p-3 text-white backdrop-blur-sm">
                    <p className="text-xs opacity-80">Quantity Sold</p>
                    <h3 className="font-bold text-lg">{bestMedicine.sales}</h3>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white/20 rounded-2xl p-3 backdrop-blur-sm">
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={data}>
                        <Bar
                            dataKey="sales"
                            fill="url(#barGradient)"
                            radius={[10, 10, 0, 0]}
                            animationDuration={800}
                        />
                        <defs>
                            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#fff" stopOpacity={0.9} />
                                <stop offset="100%" stopColor="#fff" stopOpacity={0.3} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.8)" />
                        <YAxis stroke="rgba(255,255,255,0.8)" />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: '10px', color: '#000' }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
