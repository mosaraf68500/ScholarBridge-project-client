import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaInfoCircle, FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const ManageScholarship = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [formData, setFormData] = useState({
    scholarshipName: "",
    universityName: "",
    universityCountry: "",
    universityCity: "",
    universityRank: "",
    subjectCategory: "",
    scholarshipCategory: "",
    degree: "",
    tuitionFees: "",
    applicationFees: "",
    serviceCharge: "",
    applicationDeadline: "",
    postDate: "",
    postedBy: "",
    universityLogo: "",
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://scholarship-budge-server.vercel.app/find-all-scholarship"
        );
        const scholarships = res.data.map(({ _id, ...rest }) => ({
          id: _id,
          _id,
          ...rest,
        }));
        setData(scholarships);
      } catch (err) {
        setError("Failed to load scholarships");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleDetails = (scholarship) => {
    Swal.fire({
      title: "Scholarship Details",
      html: `<pre style="text-align:left;">${JSON.stringify(
        scholarship,
        null,
        2
      )}</pre>`,
      icon: "info",
      width: 600,
      confirmButtonText: "Close",
    });
  };

  const handleEdit = (scholarship) => {
    setSelectedScholarship(scholarship);
    setFormData({
      scholarshipName: scholarship.scholarshipName || "",
      universityName: scholarship.universityName || "",
      universityCountry: scholarship.universityCountry || "",
      universityCity: scholarship.universityCity || "",
      universityRank: scholarship.universityRank || "",
      subjectCategory: scholarship.subjectCategory || "",
      scholarshipCategory: scholarship.scholarshipCategory || "",
      degree: scholarship.degree || "",
      tuitionFees: scholarship.tuitionFees || "",
      applicationFees: scholarship.applicationFees || "",
      serviceCharge: scholarship.serviceCharge || "",
      applicationDeadline: scholarship.applicationDeadline
        ? scholarship.applicationDeadline.split("T")[0]
        : "",
      postDate: scholarship.postDate ? scholarship.postDate.split("T")[0] : "",
      postedBy: scholarship.postedBy || "",
      universityLogo: scholarship.universityLogo || "",
    });
    setIsEditModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, universityLogo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `https://scholarship-budge-server.vercel.app/Scholarships/${selectedScholarship.id}`,
        {
          ...formData,
          universityRank: Number(formData.universityRank),
          tuitionFees: formData.tuitionFees ? Number(formData.tuitionFees) : 0,
          applicationFees: Number(formData.applicationFees),
          serviceCharge: Number(formData.serviceCharge),
        }
      );

      const updatedScholar = { ...formData, id: selectedScholarship.id };
      setData((prevData) =>
        prevData.map((item) =>
          item.id === selectedScholarship.id ? updatedScholar : item
        )
      );

      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Scholarship updated successfully!",
        timer: 2000,
        showConfirmButton: false,
      });

      setIsEditModalOpen(false);
      setSelectedScholarship(null);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong while updating!",
      });
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this scholarship?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(
            `https://scholarship-budge-server.vercel.app/Scholarships/${id}`
          );
          setData((prev) => prev.filter((item) => item.id !== id));
          Swal.fire("Deleted!", "Scholarship deleted successfully!", "success");
        } catch {
          Swal.fire("Failed!", "Delete failed. Try again.", "error");
        }
      }
    });
  };

  if (loading) return <div className="text-center py-10">Loading scholarships...</div>;
  if (error) return <div className="text-red-500 text-center">{error}</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-[#22A3D1] text-center">
        Manage Scholarships
      </h2>

      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
        <table className="min-w-full bg-white border-collapse">
          <thead className="bg-[#22A3D1] text-white">
            <tr>
              <th className="px-6 py-3 text-left font-medium">Scholarship Name</th>
              <th className="px-6 py-3 text-left font-medium">University Name</th>
              <th className="px-6 py-3 text-left font-medium">Subject Category</th>
              <th className="px-6 py-3 text-left font-medium">Degree</th>
              <th className="px-6 py-3 text-left font-medium">Application Fees</th>
              <th className="px-6 py-3 text-left font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((scholarship) => (
              <tr
                key={scholarship.id}
                className="hover:bg-[#e0f7ff] transition-colors duration-200"
              >
                <td className="px-6 py-4">{scholarship.scholarshipName}</td>
                <td className="px-6 py-4">{scholarship.universityName}</td>
                <td className="px-6 py-4">{scholarship.subjectCategory}</td>
                <td className="px-6 py-4">{scholarship.degree}</td>
                <td className="px-6 py-4">{scholarship.applicationFees}</td>
                <td className="px-6 py-4 flex space-x-3">
                  <button
                    onClick={() => handleDetails(scholarship)}
                    title="Details"
                    className="text-[#22A3D1] hover:text-blue-800 transition-colors duration-200"
                  >
                    <FaInfoCircle size={18} />
                  </button>
                  <button
                    onClick={() => handleEdit(scholarship)}
                    title="Edit"
                    className="text-green-600 hover:text-green-800 transition-colors duration-200"
                  >
                    <FaEdit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(scholarship.id)}
                    title="Delete"
                    className="text-red-600 hover:text-red-800 transition-colors duration-200"
                  >
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 animate-fadeIn">
          <div
            className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl transform transition-transform duration-300 scale-95 animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-5 text-center text-[#22A3D1]">
              ✏️ Edit Scholarship
            </h3>

            <form
              onSubmit={handleUpdateSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {[
                { name: "scholarshipName", placeholder: "Scholarship Name", type: "text" },
                { name: "universityName", placeholder: "University Name", type: "text" },
                { name: "universityCountry", placeholder: "University Country", type: "text" },
                { name: "universityCity", placeholder: "University City", type: "text" },
                { name: "universityRank", placeholder: "University World Rank", type: "number" },
                { name: "tuitionFees", placeholder: "Tuition Fees (optional)", type: "number" },
                { name: "applicationFees", placeholder: "Application Fees", type: "number" },
                { name: "serviceCharge", placeholder: "Service Charge", type: "number" },
                { name: "applicationDeadline", placeholder: "Application Deadline", type: "date" },
                { name: "postDate", placeholder: "Post Date", type: "date" },
                { name: "postedBy", placeholder: "Posted User Email", type: "email" },
              ].map((input) => (
                <input
                  key={input.name}
                  type={input.type}
                  name={input.name}
                  placeholder={input.placeholder}
                  onChange={handleChange}
                  value={formData[input.name]}
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200"
                  required={input.name !== "tuitionFees"}
                />
              ))}

              {/* Selects */}
              <select
                name="subjectCategory"
                onChange={handleChange}
                value={formData.subjectCategory}
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200"
                required
              >
                <option value="">Select Subject Category</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Engineering">Engineering</option>
                <option value="Doctor">Doctor</option>
              </select>

              <select
                name="scholarshipCategory"
                onChange={handleChange}
                value={formData.scholarshipCategory}
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200"
                required
              >
                <option value="">Select Scholarship Category</option>
                <option value="Full Fund">Full Fund</option>
                <option value="Partial">Partial</option>
                <option value="Self Fund">Self Fund</option>
              </select>

              <select
                name="degree"
                onChange={handleChange}
                value={formData.degree}
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200"
                required
              >
                <option value="">Select Degree</option>
                <option value="Diploma">Diploma</option>
                <option value="Bachelor">Bachelor</option>
                <option value="Masters">Masters</option>
              </select>

              {/* Image */}
              <div className="flex flex-col col-span-full">
                <label className="font-medium mb-1">University Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="file-input border border-gray-300 rounded px-3 py-2"
                />
                {formData.universityLogo && (
                  <img
                    src={formData.universityLogo}
                    alt="University"
                    className="mt-2 w-28 h-28 object-cover rounded-lg border"
                  />
                )}
              </div>

              <button
                type="submit"
                className="col-span-full bg-[#22A3D1] hover:bg-[#1b8bbd] text-white font-semibold py-3 rounded-lg transition duration-200"
              >
                ✅ Update Scholarship
              </button>
            </form>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tailwind animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out forwards;
          }

          @keyframes scaleUp {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          .animate-scaleUp {
            animation: scaleUp 0.3s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default ManageScholarship;
