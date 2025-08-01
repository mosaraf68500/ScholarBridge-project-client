import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell // ✅ <-- Add this line
} from "recharts";


const data = [
  {
    name: "Reviewed",
    count: 25,
    fill: "#4ade80", // green
  },
  {
    name: "Pending",
    count: 10,
    fill: "#facc15", // yellow
  },
  {
    name: "Approved",
    count: 18,
    fill: "#60a5fa", // blue
  },
  {
    name: "Rejected",
    count: 7,
    fill: "#f87171", // red
  },
  {
    name: "Reviews",
    count: 40,
    fill: "#a78bfa", // purple
  },
];

const ModeratorAnalytics = () => {
  return (
    <div className="w-full p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        Scholarship Moderation Analytics
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#8884d8">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ModeratorAnalytics;
