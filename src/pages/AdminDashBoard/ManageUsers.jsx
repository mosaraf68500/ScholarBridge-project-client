import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Swal from "sweetalert2";

const API_BASE = "https://scholarship-budge-server.vercel.app";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredRole, setFilteredRole] = useState("all");
  const [searchEmail, setSearchEmail] = useState("");

  // Helper to get token from localStorage
  const getToken = () => localStorage.getItem("access-token");

  // Generic axios config with fresh token header
  const getAuthConfig = () => {
    const token = getToken();
    if (!token) {
      toast.error("Unauthorized: No access token found. Please login.");
      return null;
    }
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  // Fetch all users
  const fetchUsers = async () => {
    const config = getAuthConfig();
    if (!config) return;

    try {
      const res = await axios.get(`${API_BASE}/users`, config);
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      if (error.response?.status === 401) {
        toast.error("Unauthorized access. Please login again.");
      } else {
        toast.error("Failed to fetch users");
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search users by email
  const handleSearch = async () => {
    if (!searchEmail.trim()) return fetchUsers();

    const config = getAuthConfig();
    if (!config) return;

    try {
      const res = await axios.get(
        `${API_BASE}/users/search?email=${encodeURIComponent(searchEmail)}`,
        config
      );
      setUsers(res.data);
      if (res.data.length > 0) {
        toast.success(`${res.data.length} user(s) found`);
      } else {
        toast.info("No user found with this email");
      }
    } catch (error) {
      console.error("Search error:", error);
      if (error.response?.status === 401) {
        toast.error("Unauthorized access. Please login again.");
      } else {
        toast.error("Search failed");
      }
    }
  };

  // Change user role
  const handleRoleChange = async (userId, newRole) => {
    const config = getAuthConfig();
    if (!config) return;

    try {
      const res = await axios.patch(
        `${API_BASE}/users/${userId}/role`,
        { role: newRole },
        config
      );
      if (res.data.success) {
        toast.success("Role updated successfully");
        fetchUsers();
      } else {
        toast.warn("Role update failed");
      }
    } catch (error) {
      console.error("Failed to update role:", error);
      if (error.response?.status === 401) {
        toast.error("Unauthorized access. Please login again.");
      } else {
        toast.error("Failed to update role");
      }
    }
  };

  // Delete user function with SweetAlert confirmation and toast feedback
  const handleDelete = (userId) => {
    const config = getAuthConfig();
    if (!config) return;

    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this user?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axios.delete(`${API_BASE}/users/${userId}`, config);
          if (res.data.success) {
            setUsers((prevUsers) =>
              prevUsers.filter((user) => user._id !== userId)
            );
            toast.success("User deleted successfully");
          } else {
            toast.error("Failed to delete user");
          }
        } catch (error) {
          console.error("Delete failed:", error);
          if (error.response?.status === 401) {
            toast.error("Unauthorized access. Please login again.");
          } else {
            toast.error("Delete failed. Try again.");
          }
        }
      }
    });
  };

  // Filter users by role if selected
  const filteredUsers =
    filteredRole === "all"
      ? users
      : users.filter((user) => user.role === filteredRole);

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
        <h2 className="text-2xl font-semibold">Manage Users</h2>

        <div className="flex flex-wrap gap-2 items-center">
          <input
            type="text"
            placeholder="Search by email"
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            className="border px-3 py-1 rounded"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Search
          </button>
          <select
            value={filteredRole}
            onChange={(e) => setFilteredRole(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option value="all">All Roles</option>
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border rounded shadow">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Email</th>
              <th className="py-2 px-4 border">Role</th>
              <th className="py-2 px-4 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user._id} className="text-center">
                  <td className="py-2 px-4 border">{user.name || "N/A"}</td>
                  <td className="py-2 px-4 border">{user.email}</td>
                  <td className="py-2 px-4 border">
                    <select
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user._id, e.target.value)
                      }
                      className="border px-2 py-1 rounded"
                    >
                      <option value="user">User</option>
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="py-2 px-4 border">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Toast Notification Container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default ManageUsers;
