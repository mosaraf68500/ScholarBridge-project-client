import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import ReviewModal from "./ReviewModal/ReviewModal";
import { FaEye, FaEdit, FaTimesCircle, FaStar } from "react-icons/fa";
import axios from "axios";
import EditModal from "./EditModal";

const MyApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editApp, setEditApp] = useState(null);

  // ✅ Load applications on mount
  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://scholarship-budge-server.vercel.app/applied-scholarships`)
      .then((res) => {
        setApplications(res.data || []);
      })
      .catch((err) => {
        console.error("Error loading applications:", err);
        Swal.fire("Error", "Failed to load applications", "error");
      })
      .finally(() => setLoading(false));
  }, []);

  // ✅ Navigate to details page
  const handleDetails = (app) => {
    navigate(`/details/${app._id}`);
  };

  // ✅ Open edit modal
  const handleEdit = (app) => {
    if (app.status !== "pending") {
      Swal.fire(
        "Not Allowed",
        "Only pending applications can be edited.",
        "warning"
      );
      return;
    }
    setEditApp(app);
    setShowEditModal(true);
  };

  // ✅ Submit updated application
  const handleEditSubmit = (updatedData) => {
    axios
      .put(
        `https://scholarship-budge-server.vercel.app/applied-scholarships/${updatedData._id}`,
        updatedData
      )
      .then(() => {
        Swal.fire("Updated!", "Application updated successfully", "success");
        setApplications((prev) =>
          prev.map((app) =>
            app._id === updatedData._id ? { ...app, ...updatedData } : app
          )
        );
      })
      .catch(() =>
        Swal.fire("Error", "Failed to update application.", "error")
      );
  };

  // ✅ Cancel application
  const handleCancel = (app) => {
    if (app.status !== "pending") {
      Swal.fire(
        "Not Allowed",
        "Only pending applications can be cancelled.",
        "warning"
      );
      return;
    }

    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to cancel this application?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .put(
            `https://scholarship-budge-server.vercel.app/applied-scholarships/${app._id}/cancel`
          )
          .then(() => {
            Swal.fire(
              "Cancelled!",
              "Your application has been cancelled.",
              "success"
            );
            setApplications((prev) =>
              prev.filter((a) => a._id !== app._id)
            );
          })
          .catch(() =>
            Swal.fire("Error", "Failed to cancel application.", "error")
          );
      }
    });
  };

  // ✅ Open review modal
  const handleReview = (app) => {
    setSelectedApp(app);
    setShowModal(true);
  };

  // ✅ Submit review to server (⭐️ Added)
  const handleReviewSubmit = (appId, reviewText) => {
    axios
      .post(
        `https://scholarship-budge-server.vercel.app/reviews`,
        { review: reviewText }
      )
      .then(() => {
        Swal.fire("Thank you!", "Review submitted successfully.", "success");
      })
      .catch(() => {
        Swal.fire("Error", "Failed to submit review.", "error");
      });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">All Applications</h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading applications...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm text-center">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-3 py-2">University Name</th>
                <th className="border px-3 py-2">University Address</th>
                <th className="border px-3 py-2">Subject Category</th>
                <th className="border px-3 py-2">Applied Degree</th>
                <th className="border px-3 py-2">Application Fees</th>
                <th className="border px-3 py-2">Service Charge</th>
                <th className="border px-3 py-2">Status</th>
                <th className="border px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-4 text-gray-500">
                    No applications found.
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app._id} className="hover:bg-gray-50">
                    <td className="border px-2 py-2">{app.university}</td>
                    <td className="border px-2 py-2">{app.address}</td>
                    <td className="border px-2 py-2">{app.subjectCategory}</td>
                    <td className="border px-2 py-2">{app.degree}</td>
                    <td className="border px-2 py-2">
                      {app.Application ? `$${app.Application}` : "N/A"}
                    </td>
                    <td className="border px-2 py-2">
                      {app.Service ? `$${app.Service}` : "N/A"}
                    </td>
                    <td
                      className={`border px-2 py-2 font-medium capitalize ${
                        app.status === "rejected"
                          ? "text-red-500"
                          : app.status === "approved"
                          ? "text-green-600"
                          : app.status === "pending"
                          ? "text-yellow-600"
                          : "text-gray-700"
                      }`}
                    >
                      {app.status}
                    </td>
                    <td className="border px-2 py-2">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleDetails(app)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Details"
                        >
                          <FaEye />
                        </button>
                        <button
                          onClick={() => handleEdit(app)}
                          className="text-yellow-500 hover:text-yellow-700"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleCancel(app)}
                          className="text-red-600 hover:text-red-800"
                          title="Cancel"
                        >
                          <FaTimesCircle />
                        </button>
                        <button
                          onClick={() => handleReview(app)}
                          className="text-green-600 hover:text-green-800"
                          title="Add Review"
                        >
                          <FaStar />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ✅ Review Modal with onSubmitReview prop added */}
      <ReviewModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        app={selectedApp}
        onSubmitReview={handleReviewSubmit} // ⭐️ এই লাইনে ফাংশন পাঠানো হয়েছে
      />

      <EditModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        app={editApp}
        onSubmit={handleEditSubmit}
      />
    </div>
  );
};

export default MyApplications;
