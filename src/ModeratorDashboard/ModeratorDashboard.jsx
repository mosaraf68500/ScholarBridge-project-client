import React, { useContext } from "react";
import { AuthContex } from "../Contex/AuthContex";
import ModeratorAnalytics from "./ModeratorAnalytics/ModeratorAnalytics";



const ModeratorDashboard = () => {
  const { user } = useContext(AuthContex);

  return (
    <div className="min-h-screen bg-sky-50">
      {/* === Moderator Top Header === */}
      <div className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-sky-700">
            Welcome, {user?.displayName || "Moderator"}!
          </h1>
          <p className="text-gray-500 text-sm">Moderator Dashboard Panel</p>
        </div>
        <div>
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="Moderator Profile"
              className="w-12 h-12 rounded-full border-2 border-sky-500"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-xl text-white">
              M
            </div>
          )}
        </div>
      </div>

      {/* === Moderator Dashboard Content === */}
      <div className="p-6">
        <p className="text-gray-600">Moderator dashboard content goes here...</p>

        <ModeratorAnalytics></ModeratorAnalytics>
      </div>
    </div>
  );
};

export default ModeratorDashboard;
