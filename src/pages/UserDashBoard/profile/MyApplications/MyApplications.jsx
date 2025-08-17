import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import ReviewModal from "./ReviewModal/ReviewModal";
import { FaEye, FaEdit, FaTimesCircle, FaStar } from "react-icons/fa";
import axios from "axios";
import EditModal from "./EditModal";
import { motion } from "framer-motion";

const MyApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editApp, setEditApp] = useState(null);

  // ✅ Load applications
  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://scholarship-budge-server.vercel.app/applied-scholarships`)
      .then((res) => {
        setApplications(res.data || []);
      })
      .catch(() => {
        Swal.fire("Error", "Failed to load applications", "error");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDetails = (app) => navigate(`/details/${app._id}`);

  const handleEdit = (app) => {
    if (app.status !== "pending") {
      return Swal.fire(
        "Not Allowed",
        "Only pending applications can be edited.",
        "warning"
      );
    }
    setEditApp(app);
    setShowEditModal(true);
  };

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
      .catch(() => Swal.fire("Error", "Failed to update application.", "error"));
  };

  const handleCancel = (app) => {
    if (app.status !== "pending") {
      return Swal.fire(
        "Not Allowed",
        "Only pending applications can be cancelled.",
        "warning"
      );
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

  const handleReview = (app) => {
    setSelectedApp(app);
    setShowModal(true);
  };

  const handleReviewSubmit = (appId, reviewText) => {
    axios
      .post(`https://scholarship-budge-server.vercel.app/reviews`, {
        review: reviewText,
      })
      .then(() => Swal.fire("Thank you!", "Review submitted successfully.", "success"))
      .catch(() => Swal.fire("Error", "Failed to submit review.", "error"));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-6"
    >
      <h2 className="text-2xl font-bold mb-6 text-sky-700 border-b pb-2">
        📑 My Applications
      </h2>

      {loading ? (
        <p className="text-center text-gray-600 animate-pulse">
          Loading applications...
        </p>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="w-full border border-gray-200 text-sm text-center bg-white rounded-lg overflow-hidden">
            <thead className="bg-sky-100 text-sky-700">
              <tr>
                <th className="border px-3 py-2">University</th>
                <th className="border px-3 py-2">Address</th>
                <th className="border px-3 py-2">Category</th>
                <th className="border px-3 py-2">Degree</th>
                <th className="border px-3 py-2">Fees</th>
                <th className="border px-3 py-2">Service</th>
                <th className="border px-3 py-2">Status</th>
                <th className="border px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-6 text-gray-500 italic">
                    No applications found.
                  </td>
                </tr>
              ) : (
                applications.map((app, index) => (
                  <motion.tr
                    key={app._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-sky-50 transition-colors duration-300"
                  >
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
                    <td className="border px-2 py-2">
                      <motion.span
                        animate={
                          app.status === "pending"
                            ? { opacity: [0.6, 1, 0.6] }
                            : {}
                        }
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                          app.status === "rejected"
                            ? "bg-red-100 text-red-600"
                            : app.status === "approved"
                            ? "bg-green-100 text-green-600"
                            : app.status === "pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {app.status}
                      </motion.span>
                    </td>
                    <td className="border px-2 py-2">
                      <div className="flex justify-center gap-3">
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          onClick={() => handleDetails(app)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Details"
                        >
                          <FaEye />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          onClick={() => handleEdit(app)}
                          className="text-yellow-500 hover:text-yellow-700"
                          title="Edit"
                        >
                          <FaEdit />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          onClick={() => handleCancel(app)}
                          className="text-red-600 hover:text-red-800"
                          title="Cancel"
                        >
                          <FaTimesCircle />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          onClick={() => handleReview(app)}
                          className="text-green-600 hover:text-green-800"
                          title="Add Review"
                        >
                          <FaStar />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <ReviewModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        app={selectedApp}
        onSubmitReview={handleReviewSubmit}
      />

      <EditModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        app={editApp}
        onSubmit={handleEditSubmit}
      />
    </motion.div>
  );
};

export default MyApplications;
