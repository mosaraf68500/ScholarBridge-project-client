import React from "react";
import { NavLink, Outlet } from "react-router";
import {
  FaHome,
  FaUser,
  FaFileAlt,
  FaStar,
  FaTasks,
  FaUserShield,
  FaGraduationCap,
  FaClipboardList,
  FaUsersCog,
  FaStarHalfAlt,
  FaArrowLeft,
} from "react-icons/fa";

import useUserRole from "../../Hooks/UseUserRole";

const DashboardLayout = () => {
  const { role, roleLoading } = useUserRole();

  const baseLinkClasses =
    "flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-colors duration-200 hover:bg-sky-100";
  const activeLinkClasses = "bg-sky-200 text-sky-800";

  const isAdmin = role === "admin";
  const isModerator = role === "moderator";
  const isAdminOrModerator = isAdmin || isModerator;

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Mobile Topbar */}
        <div className="navbar bg-base-300 w-full lg:hidden">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block w-6 h-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>
          </div>
          <div className="flex-1 text-xl font-semibold ml-3">Dashboard</div>
        </div>

        {/* Main Content */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
        <ul className="menu w-80 min-h-full bg-base-200 text-base-content p-4 space-y-1 overflow-y-auto">
          {/* Common User Links */}
          <li>
            <NavLink
              to="/dashboardLayout"
              className={({ isActive }) =>
                `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              <FaHome />
              DashBoard Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/dashboardLayout/profile"
              className={({ isActive }) =>
                `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              <FaUser />
              My Profile
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/dashboardLayout/application"
              className={({ isActive }) =>
                `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              <FaFileAlt />
              My Applications
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              <FaArrowLeft />
              Back To Home page
            </NavLink>
          </li>

          {/* Common for Admin and Moderator */}
          {!roleLoading && isAdminOrModerator && (
            <>
              <li>
                <NavLink
                  to="/dashboardLayout/Manage-Scholarship"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaClipboardList />
                  Manage Scholarships
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboardLayout/add-scholarship"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaGraduationCap />
                  Add Scholarship
                </NavLink>
              </li>
            </>
          )}

          {/* Moderator Only */}
          {!roleLoading && isModerator && (
            <>
              <li>
                <NavLink
                  to="/dashboardLayout/all-reviews"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaStarHalfAlt />
                  All Reviews
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboardLayout/Manage-Applied-scholarship"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaClipboardList />
                  All Applied Scholarships
                </NavLink>
              </li>
            </>
          )}

          {/* Admin Only */}
          {!roleLoading && isAdmin && (
            <>
              <li>
                <NavLink
                  to="/dashboardLayout/makeAdmin"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaUserShield />
                  Make Admin
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboardLayout/Manage-Applied-Application"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaClipboardList />
                  Manage Applications
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboardLayout/manage-users"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaUsersCog />
                  Manage Users
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboardLayout/manage-reviews"
                  className={({ isActive }) =>
                    `${baseLinkClasses} ${isActive ? activeLinkClasses : ""}`
                  }
                >
                  <FaStarHalfAlt />
                  Manage Reviews
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DashboardLayout;
