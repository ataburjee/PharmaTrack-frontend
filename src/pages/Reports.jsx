import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiPackage,
  FiUsers,
  FiClock,
  FiDownload,
  FiBook,
} from "react-icons/fi";

import { useState } from "react";
import LineChartCard from "../components/LineChartCard";
import OrderStatusChart from "../components/OrderStatusChart";
import TopMedicinesChart from "../components/TopMedicinesChart";
import KPICards from "../components/KPICards";

export default function Reports() {
  const [dateRange] = useState("Oct 2025");

  const orderStatus = [
    { name: "Completed", value: 65 },
    { name: "Pending", value: 25 },
    { name: "Cancelled", value: 10 },
  ];

  const topMedicines = [
    { name: "Paracetamol", sales: 350 },
    { name: "Azithromycin", sales: 280 },
    { name: "Cetrizine", sales: 220 },
    { name: "Amoxicillin", sales: 190 },
    { name: "Dolo 650", sales: 160 },
  ];

  const COLORS = ["#34D399", "#FBBF24", "#F87171"];

  const reports = [
    {
      id: 1,
      name: "Monthly Sales Report",
      date: "2025-10-01",
      type: "Sales",
      status: "Completed",
    },
    {
      id: 2,
      name: "Supplier Performance",
      date: "2025-09-28",
      type: "Supplier",
      status: "Completed",
    },
    {
      id: 3,
      name: "Pending Orders Overview",
      date: "2025-09-25",
      type: "Orders",
      status: "In Progress",
    },
  ];

  const metrics = {
    totalSales: 1000,
    totalOrders: 1200,
    pendingDeliveries: 750,
    activeSuppliers: 53,
  }

  return (
    <div className="p-6 from-indigo-400 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
        <h1 className="flex items-center gap-2 text-3xl font-bold">
          <FiBook className="text-blue-600" />
          <span className="bg-blue-500 bg-clip-text text-transparent">
            Report Dashboard
          </span>
        </h1>
          <p className="text-sm text-gray-500">Insight overview for {dateRange}</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 shadow-sm">
          <FiDownload /> Export Report
        </button>
      </div>

      <KPICards metrics={metrics}/>

      <div className="space-y-10 mb-12">
        <LineChartCard/>
        <OrderStatusChart orderStatus={orderStatus} COLORS={COLORS} dateRange={dateRange}/>
        <TopMedicinesChart data={topMedicines}/>
      </div>

      {/* Recent Reports Table */}
      <motion.div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Reports</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-indigo-50 text-indigo-700">
              <tr>
                <th className="px-4 py-3 font-medium">Report Name</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b last:border-none hover:bg-indigo-50 transition-all">
                  <td className="px-4 py-3 font-medium text-gray-800">{report.name}</td>
                  <td className="px-4 py-3 text-gray-600">{report.date}</td>
                  <td className="px-4 py-3 text-gray-600">{report.type}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-1 text-xs rounded-full font-medium ${
                        report.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : report.status === "In Progress"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-indigo-600 hover:underline text-sm">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
