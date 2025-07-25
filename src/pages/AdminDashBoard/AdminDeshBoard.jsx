import { useState } from "react";
import {
  UserCircle,
  PlusCircle,
  BookOpen,
  Users,
  FileText,
  Star,
} from "lucide-react";
import AdminProfile from "./AdminProfile";
import AddScholarship from "./AddScholarship";
import ManageScholarship from "./ManageScholarship";
import ManageAppliedApplication from "./ManageAppliedApplication";
import ManageUsers from "./ManageUsers";
import ManageReview from "./ManageReview";

const AdminDashboard = () => {
  const [activePage, setActivePage] = useState("admin-profile");

  const navItems = [
    { id: "admin-profile", label: "Admin Profile", icon: <UserCircle className="w-5 h-5" /> },
    { id: "add-scholarship", label: "Add Scholarship", icon: <PlusCircle className="w-5 h-5" /> },
    { id: "manage-scholarship", label: "Manage Scholarship", icon: <BookOpen className="w-5 h-5" /> },
    { id: "manage-application", label: "Manage Applications", icon: <FileText className="w-5 h-5" /> },
    { id: "manage-users", label: "Manage Users", icon: <Users className="w-5 h-5" /> },
    { id: "manage-review", label: "Manage Review", icon: <Star className="w-5 h-5" /> },
  ];

  const renderPage = () => {
    switch (activePage) {
      case "admin-profile":
        return <AdminProfile />;
      case "add-scholarship":
        return <AddScholarship />;
      case "manage-scholarship":
        return <ManageScholarship />;
      case "manage-application":
        return <ManageAppliedApplication />;
      case "manage-users":
        return <ManageUsers />;
      case "manage-review":
        return <ManageReview />;
      default:
        return <AdminProfile />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white  shadow-md">
        <div className="p-5 text-xl font-bold text-center border-b bg-blue-600 text-white">
          🎓 Admin Panel
        </div>
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex items-center gap-3 w-full px-4 py-2 text-left rounded-lg 
                ${
                  activePage === item.id
                    ? "bg-blue-100 text-blue-600 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                } transition-all`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          {navItems.find((item) => item.id === activePage)?.label}
        </h1>
        <div className="bg-white rounded-xl shadow-sm p-6">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
