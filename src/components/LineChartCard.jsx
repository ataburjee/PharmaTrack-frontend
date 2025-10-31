import { motion } from "framer-motion";
import { useState } from "react";
import { FiBarChart2 } from "react-icons/fi";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function LineChartCard() {
    const [dateRange] = useState("Oct 2025");
    const salesTrend = [
        { month: "Jan", sales: 1200 },
        { month: "Feb", sales: 2100 },
        { month: "Mar", sales: 1600 },
        { month: "Apr", sales: 2400 },
        { month: "May", sales: 2000 },
        { month: "Jun", sales: 2900 },
        { month: "Jul", sales: 2700 },
        { month: "Aug", sales: 3100 },
        { month: "Sep", sales: 3500 },
        { month: "Oct", sales: 4200 },
      ];
    return (
        <>
            <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 p-6 rounded-3xl shadow-xl overflow-hidden"
            >
                {/* Header with totals */}
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className="text-white text-xl font-bold flex items-center gap-2">
                            <FiBarChart2 /> Monthly Sales Trend
                        </h2>
                        <p className="text-indigo-200 text-sm mt-1">Overview for {dateRange}</p>
                    </div>
                    {/* Filter */}
                    <select className="bg-white/20 text-white px-3 py-1 rounded-md backdrop-blur-sm">
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Yearly</option>
                    </select>
                </div>

                {/* Mini KPIs */}
                <div className="flex gap-4 mb-4">
                    <div className="flex-1 bg-white/20 rounded-xl p-3 text-white backdrop-blur-sm">
                        <p className="text-xs opacity-80">Total Sales</p>
                        <h3 className="font-bold text-lg">₹42,000</h3>
                    </div>
                    <div className="flex-1 bg-white/20 rounded-xl p-3 text-white backdrop-blur-sm">
                        <p className="text-xs opacity-80">Best Month</p>
                        <h3 className="font-bold text-lg">Oct</h3>
                    </div>
                    <div className="flex-1 bg-white/20 rounded-xl p-3 text-white backdrop-blur-sm">
                        <p className="text-xs opacity-80">Growth</p>
                        <h3 className="font-bold text-lg">+18%</h3>
                    </div>
                </div>

                {/* Chart */}
                <div className="bg-white/20 rounded-2xl p-3 backdrop-blur-sm">
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={salesTrend}>
                            <Line type="monotone" dataKey="sales" stroke="#ffffff" strokeWidth={3} dot={{ r: 5 }} />
                            <XAxis dataKey="month" stroke="rgba(255,255,255,0.8)" />
                            <YAxis stroke="rgba(255,255,255,0.8)" />
                            <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: '10px', color: '#000' }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </>
    )
}