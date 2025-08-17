import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const AddScholarship = () => {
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
  });

  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    if (!image) return;

    const form = new FormData();
    form.append("image", image);

    setUploading(true);
    try {
      const res = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_Imagebb_KEY}`,
        form
      );
      setImageUrl(res.data.data.url);
    } catch (err) {
      console.error("Image upload failed:", err);
      Swal.fire({
        icon: "error",
        title: "Image Upload Failed",
        text: "Please try again!",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageUrl) {
      return Swal.fire({
        icon: "warning",
        title: "Image Required",
        text: "Please upload an image before submitting.",
      });
    }

    const payload = { ...formData, universityLogo: imageUrl };

    try {
      await axios.post(
        "https://scholarship-budge-server.vercel.app/scholarships",
        payload
      );

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Scholarship added successfully!",
        showConfirmButton: false,
        timer: 2000,
      });

      setFormData({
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
      });
      setImageUrl("");
    } catch (err) {
      console.error("Error submitting form:", err);
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Failed to submit the scholarship. Please try again.",
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-8 animate-fadeIn">
      <h2 className="text-3xl font-bold mb-6 text-center text-[#22A3D1]">
        Add New Scholarship
      </h2>

      <form
        onSubmit={handleSubmit}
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
            value={formData[input.name]}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200 shadow-sm"
            required={input.name !== "tuitionFees"}
          />
        ))}

        {/* Selects */}
        <select
          name="subjectCategory"
          value={formData.subjectCategory}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200 shadow-sm"
          required
        >
          <option value="">Select Subject Category</option>
          <option value="Agriculture">Agriculture</option>
          <option value="Engineering">Engineering</option>
          <option value="Doctor">Doctor</option>
        </select>

        <select
          name="scholarshipCategory"
          value={formData.scholarshipCategory}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200 shadow-sm"
          required
        >
          <option value="">Select Scholarship Category</option>
          <option value="Full Fund">Full Fund</option>
          <option value="Partial">Partial</option>
          <option value="Self Fund">Self Fund</option>
        </select>

        <select
          name="degree"
          value={formData.degree}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition duration-200 shadow-sm"
          required
        >
          <option value="">Select Degree</option>
          <option value="Diploma">Diploma</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Masters">Masters</option>
        </select>

        {/* Image Upload */}
        <div className="flex flex-col col-span-full">
          <label className="font-medium mb-1">University Logo/Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input border border-gray-300 rounded-lg px-3 py-2 shadow-sm"
          />
          {uploading && (
            <p className="text-[#22A3D1] text-sm mt-1 animate-pulse">
              Uploading image...
            </p>
          )}
          {imageUrl && (
            <img
              src={imageUrl}
              alt="University"
              className="mt-3 w-28 h-28 object-cover rounded-lg border shadow-md transition transform hover:scale-105"
            />
          )}
        </div>

        <button
          type="submit"
          className="col-span-full bg-[#22A3D1] hover:bg-[#1b8bbd] text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          Add Scholarship
        </button>
      </form>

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

export default AddScholarship;
