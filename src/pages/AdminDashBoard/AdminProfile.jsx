import React, { useContext } from "react";
import { AuthContex } from "../../Contex/AuthContex";

const AdminProfile = () => {
  const { user } = useContext(AuthContex);
  console.log(user)

  if (!user) {
    return <p className="text-red-500 text-center mt-10">User not found!</p>;
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6 mt-10">
      <div className="flex flex-col items-center">
        <img
          className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gray-300"
          src={
            user.photoURL?.startsWith("http")
              ? user.photoURL
              : "https://i.ibb.co/2FsfXqM/default-avatar.png"
          }
          alt={user.name || "User Profile"}
        />
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          {user.name || "Unnamed User"}
        </h2>
        <p className="text-gray-600 mb-2">{user.email || "No email available"}</p>

        {/* Show role only if not a regular user */}
        {user.role && user.role.toLowerCase() !== "user" && (
          <span className="mt-1 px-3 py-1 text-sm font-medium bg-blue-100 text-blue-700 rounded-full">
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </span>
        )}

        <div className="mt-4 text-sm text-gray-500 text-center">
          <p>Welcome to your dashboard.</p>
          <p>You can manage scholarships, users, reviews, and more.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
