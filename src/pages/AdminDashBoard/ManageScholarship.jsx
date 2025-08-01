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
    universityLogo: "", // For image url or base64
  });

  // Loading scholarships from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://scholarship-budge-server.vercel.app/find-all-scholarship"
        );

        // ডেটা ম্যাপ করে id যুক্ত করা (_id থেকে id)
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

  // Show details alert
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

  // Edit button click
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

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Image upload handler (assuming base64 or URL upload)
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // Simple file reader for base64 preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, universityLogo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // Update submit handler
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

      console.log("Response from backend:", res.data);

      // Local formData দিয়েই আপডেট করলাম UI তে
      const updatedScholar = {
        ...formData,
        id: selectedScholarship.id,
      };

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
      console.error("Update failed:", err);

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong while updating!",
      });
    }
  };

  // Delete handler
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

  if (loading) return <div>Loading scholarships...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Manage Scholarships</h2>

      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">
              Scholarship Name
            </th>
            <th className="border border-gray-300 px-4 py-2">
              University Name
            </th>
            <th className="border border-gray-300 px-4 py-2">
              Subject Category
            </th>
            <th className="border border-gray-300 px-4 py-2">Degree</th>
            <th className="border border-gray-300 px-4 py-2">
              Application Fees
            </th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((scholarship) => (
            <tr key={scholarship.id} className="hover:bg-gray-100">
              <td className="border border-gray-300 px-4 py-2">
                {scholarship.scholarshipName}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {scholarship.universityName}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {scholarship.subjectCategory}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {scholarship.degree}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {scholarship.applicationFees}
              </td>
              <td className="border border-gray-300 px-4 py-2 space-x-2">
                <button
                  onClick={() => handleDetails(scholarship)}
                  title="Details"
                  className="text-blue-600 hover:text-blue-800"
                >
                  <FaInfoCircle />
                </button>
                <button
                  onClick={() => handleEdit(scholarship)}
                  title="Edit"
                  className="text-green-600 hover:text-green-800"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => handleDelete(scholarship.id)} 
                  title="Delete"
                  className="text-red-600 hover:text-red-800"
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Modal */}
      {/* Edit Modal */}
      {isEditModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => setIsEditModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4 text-center text-purple-700">
              ✏️ Edit Scholarship Information
            </h3>

            <form
              onSubmit={handleUpdateSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {/* Input Fields */}
              {[
                {
                  name: "scholarshipName",
                  placeholder: "Scholarship Name",
                  type: "text",
                },
                {
                  name: "universityName",
                  placeholder: "University Name",
                  type: "text",
                },
                {
                  name: "universityCountry",
                  placeholder: "University Country",
                  type: "text",
                },
                {
                  name: "universityCity",
                  placeholder: "University City",
                  type: "text",
                },
                {
                  name: "universityRank",
                  placeholder: "University World Rank",
                  type: "number",
                },
                {
                  name: "tuitionFees",
                  placeholder: "Tuition Fees (optional)",
                  type: "number",
                },
                {
                  name: "applicationFees",
                  placeholder: "Application Fees",
                  type: "number",
                },
                {
                  name: "serviceCharge",
                  placeholder: "Service Charge",
                  type: "number",
                },
                {
                  name: "applicationDeadline",
                  placeholder: "Application Deadline",
                  type: "date",
                },
                { name: "postDate", placeholder: "Post Date", type: "date" },
                {
                  name: "postedBy",
                  placeholder: "Posted User Email",
                  type: "email",
                },
              ].map((input) => (
                <input
                  key={input.name}
                  type={input.type}
                  name={input.name}
                  placeholder={input.placeholder}
                  onChange={handleChange}
                  value={formData[input.name]}
                  className="input border border-gray-300 rounded px-2 py-1"
                  required={input.name !== "tuitionFees"} // tuitionFees is optional
                />
              ))}

              {/* Select Dropdowns */}
              <select
                name="subjectCategory"
                onChange={handleChange}
                value={formData.subjectCategory}
                className="input border border-gray-300 rounded px-2 py-1"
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
                className="input border border-gray-300 rounded px-2 py-1"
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
                className="input border border-gray-300 rounded px-2 py-1"
                required
              >
                <option value="">Select Degree</option>
                <option value="Diploma">Diploma</option>
                <option value="Bachelor">Bachelor</option>
                <option value="Masters">Masters</option>
              </select>

              {/* Image Upload */}
              <div className="flex flex-col col-span-full">
                <label className="font-medium mb-1">
                  University Logo/Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="file-input"
                />
                {formData.universityLogo && (
                  <img
                    src={formData.universityLogo}
                    alt="University"
                    className="mt-2 w-24 h-24 object-cover rounded"
                  />
                )}
              </div>

              <button
                type="submit"
                className="col-span-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded"
              >
                ✅ Update Scholarship
              </button>
            </form>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageScholarship;
