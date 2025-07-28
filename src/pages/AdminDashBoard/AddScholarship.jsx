import React, { useState } from "react";
import axios from "axios";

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

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle image upload to imgbb
  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    const form = new FormData();
    form.append("image", image);

    setUploading(true);
    try {
      const res = await axios.post(
        `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_Imagebb_KEY
        }`,
        form
      );
      setImageUrl(res.data.data.url);
    } catch (err) {
      console.error("Image upload failed:", err);
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  };
  console.log(formData);
  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      universityLogo: imageUrl,
    };

    try {
      await axios.post("http://localhost:5000/Scholarships", payload);
      alert("Scholarship added successfully!");
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Failed to submit form.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-xl mt-6">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Add New Scholarship
      </h2>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {/* Text Inputs */}
        <input
          type="text"
          name="scholarshipName"
          placeholder="Scholarship Name"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="text"
          name="universityName"
          placeholder="University Name"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="text"
          name="universityCountry"
          placeholder="University Country"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="text"
          name="universityCity"
          placeholder="University City"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="number"
          name="universityRank"
          placeholder="University World Rank"
          onChange={handleChange}
          className="input"
          required
        />

        {/* Dropdowns */}
        <select
          name="subjectCategory"
          onChange={handleChange}
          className="input"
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
          className="input"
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
          className="input"
          required
        >
          <option value="">Select Degree</option>
          <option value="Diploma">Diploma</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Masters">Masters</option>
        </select>

        {/* Fees and Dates */}
        <input
          type="number"
          name="tuitionFees"
          placeholder="Tuition Fees (optional)"
          onChange={handleChange}
          className="input"
        />
        <input
          type="number"
          name="applicationFees"
          placeholder="Application Fees"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="number"
          name="serviceCharge"
          placeholder="Service Charge"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="date"
          name="applicationDeadline"
          placeholder="Application Deadline"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="date"
          name="postDate"
          placeholder="Post Date"
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="email"
          name="postedBy"
          placeholder="Posted User Email"
          onChange={handleChange}
          className="input"
          required
        />

        {/* Image Upload */}
        <div className="flex flex-col col-span-full">
          <label className="font-medium mb-1">University Logo/Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
          />
          {uploading && (
            <p className="text-blue-500 text-sm mt-1">Uploading image...</p>
          )}
          {imageUrl && (
            <img
              src={imageUrl}
              alt="University"
              className="mt-2 w-24 h-24 object-cover rounded"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="col-span-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
        >
          Add Scholarship
        </button>
      </form>
    </div>
  );
};

export default AddScholarship;
