import React, { useContext } from "react";
import { AuthContex } from "../../Contex/AuthContex";

const DashBoardUser = () => {
  const { user } = useContext(AuthContex);

  return (
    <div className="min-h-screen bg-sky-50">
      {/* === Top Header === */}
      <div className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-sky-700">
            Welcome, {user?.displayName || "User"}!
          </h1>
          <p className="text-gray-500 text-sm">Your personal dashboard</p>
        </div>
        <div>
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="User Profile"
              className="w-12 h-12 rounded-full border-2 border-sky-500"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-xl text-white">
              ?
            </div>
          )}
        </div>
      </div>

      {/* === Other user dashboard content below === */}
      <div className="p-6">
        
        <p className="text-gray-600">User dashboard content goes here...</p>
      </div>
    </div>
  );
};

export default DashBoardUser;
