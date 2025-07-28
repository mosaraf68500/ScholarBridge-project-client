import Swal from "sweetalert2";
import { useState } from "react";
import ReviewModal from "./ReviewModal/ReviewModal";
import { useNavigate } from "react-router";

// Icons
import { FaEye, FaEdit, FaTimesCircle, FaStar } from "react-icons/fa";

const mockApplications = [
  {
    _id: "1",
    university: "Harvard University",
    address: "Cambridge, MA",
    fees: "$100",
    service: "$20",
    status: "pending", // or processing, completed, rejected
  },
];

const MyApplications = () => {
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleEdit = (app) => {
    if (app.status !== "pending") {
      Swal.fire("Cannot Edit", "Application is already processing or completed.", "warning");
      return;
    }
    navigate(`/edit-application/${app._id}`);
  };

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to cancel this application?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, cancel it!",
    }).then((result) => {
      if (result.isConfirmed) {
        // TODO: cancel API call
        Swal.fire("Cancelled!", "Your application has been cancelled.", "success");
      }
    });
  };

  const handleReview = (app) => {
    setSelectedApp(app);
    setShowModal(true);
  };

  const handleDetails = (appId) => {
    navigate(`/scholarships/${appId}`);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">My Applications</h2>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100 text-center">
            <tr>
              <th className="border px-2 py-2">University</th>
              <th className="border px-2 py-2">Address</th>
              <th className="border px-2 py-2">App. Fee</th>
              <th className="border px-2 py-2">Service</th>
              <th className="border px-2 py-2">Status</th>
              <th className="border px-2 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockApplications.map((app) => (
              <tr key={app._id} className="text-center">
                <td className="border px-2 py-1">{app.university}</td>
                <td className="border px-2 py-1">{app.address}</td>
                <td className="border px-2 py-1">{app.fees}</td>
                <td className="border px-2 py-1">{app.service}</td>
                <td className={`border px-2 py-1 capitalize font-medium ${app.status === "rejected" ? "text-red-500" : ""}`}>
                  {app.status}
                </td>
                <td className="border px-2 py-1">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => handleDetails(app._id)}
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
                      onClick={() => handleCancel(app._id)}
                      className="text-red-600 hover:text-red-800"
                      title="Cancel"
                    >
                      <FaTimesCircle />
                    </button>
                    <button
                      onClick={() => handleReview(app)}
                      className="text-green-600 hover:text-green-800"
                      title="Review"
                    >
                      <FaStar />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review Modal */}
      <ReviewModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        app={selectedApp}
      />
    </div>
  );
};

export default MyApplications;
