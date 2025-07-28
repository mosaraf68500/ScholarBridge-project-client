import React from 'react';
import { NavLink, Outlet } from 'react-router';

const DashboardLayout = () => {
    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">

                {/* ✅ Top Navbar Title */}
                <div className="navbar bg-base-300 w-full">
                    <div className="flex-none lg:hidden">
                        <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="inline-block h-6 w-6 stroke-current"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            </svg>
                        </label>
                    </div>
                    <div className="flex-1 text-xl font-bold px-4">
                        Dashboard
                    </div>
                </div>

                {/* ✅ Page content will be shown here */}
                <div className="p-4">
                    <Outlet />
                </div>
            </div>

            <div className="drawer-side">
                <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
                <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4 space-y-2">
                    
                    {/* ✅ Sidebar Menu */}
                    <li>
                        <NavLink to="/dashboardLayout">🏠 Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboardLayout/profile">👤 My Profile</NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboardLayout/application">📄 My Application</NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboardLayout/reviews">⭐ My Reviews</NavLink>
                    </li>

                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;
