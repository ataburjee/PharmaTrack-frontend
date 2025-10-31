import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa"];

export default function CategoryChart({ medicines, filteredCategory, setFilteredCategory }) {
  const data = useMemo(() => {
    const counts = {};
    medicines.forEach((m) => {
      counts[m.category] = (counts[m.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [medicines]);

  const handleClick = (data) => {
    setFilteredCategory((prev) => (prev === data.name ? null : data.name));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Category Distribution</h2>
      <div className="flex justify-center">
        <PieChart width={400} height={300}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            onClick={handleClick}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                opacity={filteredCategory === entry.name ? 1 : 0.6}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
      {filteredCategory && (
        <p className="text-center text-gray-600 mt-2">
          Showing medicines in <span className="font-medium">{filteredCategory}</span> category
        </p>
      )}
    </div>
  );
}
