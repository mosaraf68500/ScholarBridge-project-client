import { NavLink, Outlet } from "react-router";

const UserDashBoard = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-100 p-4 space-y-4">
        <h2 className="text-xl font-bold mb-4">User Panel</h2>
        <NavLink to="profile" className={({ isActive }) =>
          isActive ? "block bg-blue-600 text-white p-2 rounded" : "block p-2 hover:bg-blue-100"
        }>
          My Profile
        </NavLink>
        <NavLink to="applications" className={({ isActive }) =>
          isActive ? "block bg-blue-600 text-white p-2 rounded" : "block p-2 hover:bg-blue-100"
        }>
          My Applications
        </NavLink>
        <NavLink to="reviews" className={({ isActive }) =>
          isActive ? "block bg-blue-600 text-white p-2 rounded" : "block p-2 hover:bg-blue-100"
        }>
          My Reviews
        </NavLink>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-white shadow-sm rounded">
        <Outlet />
      </main>
    </div>
  );
};

export default UserDashBoard;
