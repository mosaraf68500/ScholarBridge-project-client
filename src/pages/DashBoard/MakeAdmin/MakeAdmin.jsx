import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { FaSearch } from "react-icons/fa";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const MakeAdmin = () => {
  const axiosSecure = useAxiosSecure();
  const [emailQuery, setEmailQuery] = useState("");

  const {
    data: users = [],
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["searchedUsers", emailQuery],
    enabled: !!emailQuery,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/search?email=${emailQuery}`);
      return res.data;
    },
  });

  const { mutateAsync: updateRole } = useMutation({
    mutationFn: async ({ id, role }) =>
      await axiosSecure.patch(`/users/${id}/role`, { role }),
    onSuccess: () => refetch(),
  });

  const handleRoleChange = async (id, newRole) => {
    const confirm = await Swal.fire({
      title: `Change role to "${newRole}"?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      await updateRole({ id, role: newRole });
      Swal.fire("Success", `Role updated to ${newRole}`, "success");
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to update user role", "error");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white shadow-xl rounded-2xl animate-fadeIn">
      <h2 className="text-3xl font-bold mb-6 text-center text-[#22A3D1]">
        Manage User Roles
      </h2>

      {/* Search */}
      <div className="flex items-center gap-3 mb-6 max-w-md mx-auto">
        <FaSearch className="text-[#22A3D1] text-xl" />
        <input
          type="text"
          className="input input-bordered w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-[#22A3D1] transition duration-200"
          placeholder="Search user by email"
          value={emailQuery}
          onChange={(e) => setEmailQuery(e.target.value)}
        />
      </div>

      {isFetching && <p className="text-center text-gray-500">Loading users...</p>}
      {!isFetching && users.length === 0 && emailQuery && (
        <p className="text-center text-gray-500">No users found.</p>
      )}

      {users.length > 0 && (
        <div className="overflow-x-auto">
          <table className="table w-full table-auto border rounded-lg shadow-md">
            <thead className="bg-[#22A3D1]/20">
              <tr>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Created At</th>
                <th className="px-4 py-2 text-left">Current Role</th>
                <th className="px-4 py-2 text-left">Change Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u._id}
                  className="hover:bg-[#22A3D1]/10 transition-colors duration-200"
                >
                  <td className="px-4 py-2">{u.email}</td>
                  <td className="px-4 py-2">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`badge px-3 py-1 rounded-full ${
                        u.role === "admin"
                          ? "bg-green-500 text-white"
                          : u.role === "moderator"
                          ? "bg-yellow-400 text-black"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {u.role || "user"}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <select
                      className="select select-bordered select-sm border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22A3D1] transition duration-200"
                      defaultValue={u.role || "user"}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    >
                      <option value="user">User</option>
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default MakeAdmin;
