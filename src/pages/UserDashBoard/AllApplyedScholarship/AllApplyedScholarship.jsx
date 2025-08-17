import React, { useState, useMemo } from "react";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const AllApplyedScholarship = () => {
  const applicationData = useLoaderData();
  const [applications, setApplications] = useState(applicationData || []);
  const [sortOrder, setSortOrder] = useState("");

  const sortedApplications = useMemo(() => {
    if (!sortOrder) return applications;

    const appsCopy = [...applications];
    if (sortOrder === "asc") {
      return appsCopy.sort(
        (a, b) => new Date(a.appliedDate) - new Date(b.appliedDate)
      );
    }
    if (sortOrder === "desc") {
      return appsCopy.sort(
        (a, b) => new Date(b.appliedDate) - new Date(a.appliedDate)
      );
    }
    return appsCopy;
  }, [applications, sortOrder]);

  const handleDetails = (app) => {
    const details = `
University: ${app.university}
Degree: ${app.degree}
Subject Category: ${app.subjectCategory}
Name: ${app.userName}
Email: ${app.userEmail}
Phone: ${app.phone}
Gender: ${app.gender}
Address: ${app.address}
SSC Result: ${app.sscResult}
HSC Result: ${app.hscResult}
Study Gap: ${app.studyGap}
Applied Date: ${new Date(app.appliedDate).toLocaleString()}
Transaction ID: ${app.transactionId}
    `;

    Swal.fire({
      title: "Application Details",
      icon: "info",
      html: `<pre style="text-align:left; font-family: monospace;">${details}</pre>`,
      customClass: { popup: "max-w-lg" },
    });
  };

  const handleFeedback = (app) => {
    Swal.fire({
      title: "Provide Feedback",
      input: "textarea",
      inputLabel: "Feedback",
      inputPlaceholder: "Write your feedback here...",
      showCancelButton: true,
      confirmButtonColor: "#22A3D1",
      cancelButtonColor: "#6b7280",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Submitted!", "Feedback submitted successfully.", "success");
      }
    });
  };

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the application.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, keep it",
      confirmButtonColor: "#22A3D1",
      cancelButtonColor: "#6b7280",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://scholarship-budge-server.vercel.app/applied-scholarships/${id}`,
          { method: "DELETE" }
        )
          .then((res) => {
            if (!res.ok) throw new Error("Failed to delete");
            return res.json();
          })
          .then((data) => {
            if (data.message === "Application deleted successfully") {
              Swal.fire("Deleted!", "Application has been removed.", "success");
              setApplications((prev) => prev.filter((app) => app._id !== id));
            } else {
              Swal.fire("Error!", data.message || "Deletion failed.", "error");
            }
          })
          .catch(() => Swal.fire("Error!", "Something went wrong.", "error"));
      }
    });
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen animate-fadeIn">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 tracking-wide">
        Manage Applied Scholarship
      </h2>

      {/* Sorting dropdown */}
      <div className="flex justify-center mb-8">
        <select
          className="border border-gray-300 rounded-md px-5 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#22A3D1] focus:border-[#22A3D1] transition"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Sort applications by applied date"
        >
          <option value="">Sort by Applied Date</option>
          <option value="asc">Oldest First</option>
          <option value="desc">Newest First</option>
        </select>
      </div>

      <div className="overflow-x-auto shadow-md rounded-lg bg-white">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-[#22A3D1]/20">
            <tr>
              {["University", "Degree", "Category", "Status", "Actions"].map(
                (header) => (
                  <th
                    key={header}
                    className="px-6 py-3 text-left text-xs font-semibold text-[#22A3D1] uppercase tracking-wider"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedApplications.length > 0 ? (
              sortedApplications.map((app, idx) => (
                <tr
                  key={app._id}
                  className="hover:bg-[#22A3D1]/10 transition cursor-pointer animate-slideUp"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700 font-medium">
                    {app.university}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                    {app.degree}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                    {app.subjectCategory}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap capitalize font-semibold text-[#22A3D1]">
                    {app.status}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap space-x-2">
                    <button
                      onClick={() => handleDetails(app)}
                      className="bg-[#22A3D1] hover:bg-[#1c8bb8] text-white px-3 py-1 rounded shadow-md transition"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => handleFeedback(app)}
                      className="bg-[#22A3D1] hover:bg-[#1c8bb8] text-white px-3 py-1 rounded shadow-md transition"
                    >
                      Feedback
                    </button>
                    <button
                      onClick={() => handleCancel(app._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow-md transition"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-400 italic font-medium"
                >
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }

          @keyframes slideUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slideUp { animation: slideUp 0.4s ease-out forwards; }
        `}
      </style>
    </div>
  );
};

export default AllApplyedScholarship;
