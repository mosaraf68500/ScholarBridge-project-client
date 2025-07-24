import Swal from "sweetalert2";
import { useState } from "react";
import ReviewModal from "./ReviewModal/ReviewModal";
// import ReviewModal from "./components/ReviewModal";

const mockApplications = [
  {
    _id: "1",
    university: "Harvard University",
    address: "Cambridge, MA",
    feedback: "Excellent applicant",
    subject: "Computer Science",
    degree: "Masters",
    fees: "$100",
    service: "$20",
    status: "pending",
  },
];

const MyApplications = () => {
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleEdit = (app) => {
    if (app.status !== "pending") {
      Swal.fire("Cannot Edit", "Application is already processing or completed.", "warning");
      return;
    }
    // Navigate to edit page or open edit modal
  };

  const handleCancel = (id) => {
    Swal.fire("Cancelled", "Your application has been cancelled.", "success");
    // API call to cancel
  };

  const handleReview = (app) => {
    setSelectedApp(app);
    setShowModal(true);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">My Applications</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>University</th>
            <th>Subject</th>
            <th>Degree</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {mockApplications.map((app) => (
            <tr key={app._id} className="text-center border-t">
              <td>{app.university}</td>
              <td>{app.subject}</td>
              <td>{app.degree}</td>
              <td>{app.status}</td>
              <td className="space-x-2">
                <button onClick={() => {}} className="btn btn-sm btn-info">Details</button>
                <button onClick={() => handleEdit(app)} className="btn btn-sm btn-warning">Edit</button>
                <button onClick={() => handleCancel(app._id)} className="btn btn-sm btn-error">Cancel</button>
                <button onClick={() => handleReview(app)} className="btn btn-sm btn-success">Add Review</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for review */}
      <ReviewModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        app={selectedApp}
      />
    </div>
  );
};

export default MyApplications;
