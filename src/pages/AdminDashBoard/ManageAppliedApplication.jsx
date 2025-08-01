import React, { useState, useMemo } from "react";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const ManageAppliedApplication = () => {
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
    const {
      university,
      degree,
      subjectCategory,
      userName,
      userEmail,
      phone,
      gender,
      address,
      sscResult,
      hscResult,
      studyGap,
      appliedDate,
      transactionId,
    } = app;

    const details = `
University: ${university}
Degree: ${degree}
Subject Category: ${subjectCategory}
Name: ${userName}
Email: ${userEmail}
Phone: ${phone}
Gender: ${gender}
Address: ${address}
SSC Result: ${sscResult}
HSC Result: ${hscResult}
Study Gap: ${studyGap}
Applied Date: ${new Date(appliedDate).toLocaleString()}
Transaction ID: ${transactionId}
    `;

    Swal.fire({
      title: "Application Details",
      icon: "info",
      html: `<pre style="text-align:left; font-family: monospace;">${details}</pre>`,
      customClass: {
        popup: "max-w-lg",
      },
    });
  };

  const handleFeedback = (app) => {
    Swal.fire({
      title: "Provide Feedback",
      input: "textarea",
      inputLabel: "Feedback",
      inputPlaceholder: "Write your feedback here...",
      showCancelButton: true,
      confirmButtonColor: "#f59e0b", // amber-500
      cancelButtonColor: "#6b7280", // gray-500
    }).then((result) => {
      if (result.isConfirmed) {
        const feedback = result.value;
        console.log("Feedback:", feedback);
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
      confirmButtonColor: "#ef4444", // red-500
      cancelButtonColor: "#6b7280", // gray-500
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://scholarship-budge-server.vercel.app/applied-scholarships/${id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => {
            if (!res.ok) {
              throw new Error("Failed to delete");
            }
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
          .catch(() => {
            Swal.fire("Error!", "Something went wrong.", "error");
          });
      }
    });
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 tracking-wide">
        Manage Applied Applications
      </h2>

      {/* Sorting dropdown */}
      <div className="flex justify-center mb-8">
        <select
          className="border border-gray-300 rounded-md px-5 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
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
          <thead className="bg-amber-100">
            <tr>
              {["University", "Degree", "Category", "Status", "Actions"].map(
                (header) => (
                  <th
                    key={header}
                    className="px-6 py-3 text-left text-xs font-semibold text-amber-700 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedApplications.length > 0 ? (
              sortedApplications.map((app) => (
                <tr
                  key={app._id}
                  className="hover:bg-amber-50 transition cursor-pointer"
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
                  <td className="px-6 py-4 whitespace-nowrap capitalize font-semibold text-amber-600">
                    {app.status}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap space-x-2">
                    <button
                      onClick={() => handleDetails(app)}
                      className="bg-amber-400 hover:bg-amber-500 text-white px-3 py-1 rounded shadow-md transition"
                      title="View Details"
                      aria-label={`View details of application from ${app.university}`}
                    >
                      Details
                    </button>
                    <button
                      onClick={() => handleFeedback(app)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded shadow-md transition"
                      title="Provide Feedback"
                    >
                      Feedback
                    </button>
                    <button
                      onClick={() => handleCancel(app._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow-md transition"
                      title="Cancel Application"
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
    </div>
  );
};

export default ManageAppliedApplication;
