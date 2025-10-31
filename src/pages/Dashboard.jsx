import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiHome, FiDownloadCloud, FiSearch } from "react-icons/fi";
import { MedicineStore } from "../store/MedicineStore";

import KPICards from "../components/dashboard/KPICards";
import SalesTrend from "../components/dashboard/SalesTrend";
import CategoryPieChart from "../components/dashboard/CategoryChart";
import RecentMedicines from "../components/dashboard/RecentMedicines";
import TopSuppliers from "../components/dashboard/TopSuppliers";
import QuickActions from "../components/dashboard/QuickActions";
import SmartInsights from "../components/dashboard/SmartInsights";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import AlertsPanel from "../components/dashboard/AlertsPanel";

export default function Dashboard() {
  const { medicines, fetchMedicines } = MedicineStore();
  const [timeframe, setTimeframe] = useState("All Time");

  useEffect(() => {
    fetchMedicines();
  }, []);

  // Compute dashboard metrics dynamically
  const metrics = useMemo(() => {
    const today = new Date();
    let total = medicines.length,
      lowStock = 0,
      expired = 0,
      expiringSoon = 0;

    medicines.forEach((m) => {
      const qty = Number(m.quantity) || 0;
      const expiry = new Date(m.expiry);
      const days = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
      if (qty <= 10) lowStock++;
      if (days < 0) expired++;
      else if (days <= 30) expiringSoon++;
    });

    return { total, lowStock, expired, expiringSoon };
  }, [medicines]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 lg:p-10 bg-gradient-to-br from-indigo-50 to-white min-h-screen"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
            <FiHome className="text-indigo-600" />
            <span className="bg-gradient-to-r from-indigo-600 to-blue-400 bg-clip-text text-transparent">
              PharmaTrack Dashboard
            </span>
          </h1>
          <p className="text-sm text-gray-500">
            Smart insights & inventory analytics at a glance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search medicine..."
              className="pl-9 pr-3 py-1.5 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <select
            className="border border-gray-200 text-sm rounded-lg px-3 py-1.5 bg-white focus:ring-2 focus:ring-indigo-400"
            onChange={(e) => setTimeframe(e.target.value)}
            value={timeframe}
          >
            <option>All Time</option>
            <option>This Month</option>
            <option>This Week</option>
            <option>Today</option>
          </select>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition">
            <FiDownloadCloud className="w-4 h-4" /> Report
          </button>
        </div>
      </div>

      {/* KPI Summary */}
      <KPICards metrics={metrics} />

      {/* Dashboard Grid */}
      <div className="pt-8">
        {/* Main Section */}
        <div className="space-y-6 lg:col-span-2">
          <SalesTrend />
          <CategoryPieChart medicines={medicines} />
          <QuickActions />
          <SmartInsights />
        </div>

        {/* Sidebar Section */}
        <div className="space-y-6">
          <RecentMedicines medicines={medicines} />
          <AlertsPanel medicines={medicines} />
          <TopSuppliers />
          <ActivityFeed />
        </div>
      </div>
    </motion.div>
  );
}
