import { NavLink, Outlet } from "react-router";

const DashBoardHome = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold mb-4">Dashboard Menu</h2>

        <NavLink
          to="user/profile"
          className={({ isActive }) =>
            `block px-4 py-2 rounded ${
              isActive ? "bg-blue-600 text-white" : "bg-gray-200"
            }`
          }
        >
          My Profile
        </NavLink>

        <NavLink
          to="user/applications"
          className={({ isActive }) =>
            `block px-4 py-2 rounded ${
              isActive ? "bg-blue-600 text-white" : "bg-gray-200"
            }`
          }
        >
          My Applications
        </NavLink>

        <NavLink
          to="user/reviews"
          className={({ isActive }) =>
            `block px-4 py-2 rounded ${
              isActive ? "bg-blue-600 text-white" : "bg-gray-200"
            }`
          }
        >
          My Reviews
        </NavLink>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
        <div className="bg-white rounded-lg p-6 shadow">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashBoardHome;
