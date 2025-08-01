import React, { useContext } from "react";
import { AuthContex } from "../../../Contex/AuthContex";
import AdminDashboardChart from "../../DashBoardUser/AdminDashboardChart/AdminDashboardChart";

const AdminDeshboard = () => {
  const { user } = useContext(AuthContex);

  return (
    <div className="min-h-screen bg-sky-50">
      {/* === Admin Top Header === */}
      <div className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-sky-700">
            Welcome, {user?.displayName || "Admin"}!
          </h1>
          <p className="text-gray-500 text-sm">Admin Dashboard Panel</p>
        </div>
        <div>
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="Admin Profile"
              className="w-12 h-12 rounded-full border-2 border-sky-500"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-xl text-white">
              A
            </div>
          )}
        </div>
      </div>

      {/* === Admin Dashboard Content === */}
      <div className="p-6">
       
        <p className="text-gray-600">Admin dashboard content goes here...</p>

        <AdminDashboardChart></AdminDashboardChart>
      </div>
    </div>
  );
};

export default AdminDeshboard;
