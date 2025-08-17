import React, { useContext } from "react";
import { AuthContex } from "../../Contex/AuthContex";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const DashBoardUser = () => {
  const { user } = useContext(AuthContex);

  
  const analyticsData = [
    { name: "Courses", value: 5 },
    { name: "Assignments", value: 12 },
    { name: "Quizzes", value: 7 },
    { name: "Certificates", value: 3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100">
      {/* === Top Header === */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-md px-6 py-4 flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-sky-700">
            Welcome, {user?.displayName || "User"}!
          </h1>
          <p className="text-gray-500 text-sm">Your personal dashboard</p>
        </div>
        <motion.div whileHover={{ scale: 1.1 }}>
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="User Profile"
              className="w-12 h-12 rounded-full border-2 border-sky-500 shadow-md"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-xl text-white">
              ?
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* === Dashboard Content === */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side - User Info */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <h2 className="text-xl font-semibold text-sky-700 mb-4">
            Profile Overview
          </h2>
          <ul className="space-y-2 text-gray-600">
            <li>
              <span className="font-medium">Name:</span>{" "}
              {user?.displayName || "N/A"}
            </li>
            <li>
              <span className="font-medium">Email:</span>{" "}
              {user?.email || "N/A"}
            </li>
            <li>
              <span className="font-medium">Role:</span> Student
            </li>
          </ul>
        </motion.div>

        {/* Right Side - Analytics Chart */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <h2 className="text-xl font-semibold text-sky-700 mb-4">
            Your Progress
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default DashBoardUser;
