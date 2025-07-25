import React, { useState } from "react";
import axios from "axios";

const AddScholarship = () => {
  const [formData, setFormData] = useState({
    scholarshipName: "",
    universityName: "",
    universityImage: "",
    universityCountry: "",
    universityCity: "",
    universityRank: "",
    subjectCategory: "Agriculture",
    scholarshipCategory: "Full fund",
    degree: "Diploma",
    tuitionFees: "",
    applicationFees: "",
    serviceCharge: "",
    applicationDeadline: "",
    postDate: "",
    postedUserEmail: "",
  });

  const [loading, setLoading] = useState(false);

  const imgbbApiKey = "YOUR_IMGBB_API_KEY"; // 🔑 Replace with your imgbb API key

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    const form = new FormData();
    form.append("image", image);

    try {
      setLoading(true);
      const res = await axios.post(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        form
      );
      setFormData((prev) => ({
        ...prev,
        universityImage: res.data.data.url,
      }));
      alert("Image uploaded successfully!");
    } catch (err) {
      alert("Image upload failed!");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.universityImage) {
      alert("Please upload the university logo/image.");
      return;
    }

    try {
      // ✅ Replace with your actual API endpoint
      console.log("Submitted Scholarship:", formData);
      alert("Scholarship added successfully!");
    } catch (error) {
      alert("Failed to add scholarship.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold mb-4">Add Scholarship</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input name="scholarshipName" placeholder="Scholarship Name" onChange={handleChange} className="input" required />
        <input name="universityName" placeholder="University Name" onChange={handleChange} className="input" required />

        <div>
          <label className="block mb-1">Upload University Logo:</label>
          <input type="file" onChange={handleImageUpload} accept="image/*" className="w-full border p-2" />
        </div>

        <input name="universityCountry" placeholder="University Country" onChange={handleChange} className="input" required />
        <input name="universityCity" placeholder="University City" onChange={handleChange} className="input" required />
        <input name="universityRank" placeholder="University World Rank" onChange={handleChange} className="input" required />

        <select name="subjectCategory" onChange={handleChange} className="input">
          <option>Agriculture</option>
          <option>Engineering</option>
          <option>Doctor</option>
        </select>

        <select name="scholarshipCategory" onChange={handleChange} className="input">
          <option>Full fund</option>
          <option>Partial</option>
          <option>Self-fund</option>
        </select>

        <select name="degree" onChange={handleChange} className="input">
          <option>Diploma</option>
          <option>Bachelor</option>
          <option>Masters</option>
        </select>

        <input name="tuitionFees" placeholder="Tuition Fees (optional)" onChange={handleChange} className="input" />
        <input name="applicationFees" placeholder="Application Fees" onChange={handleChange} className="input" required />
        <input name="serviceCharge" placeholder="Service Charge" onChange={handleChange} className="input" required />

        <input name="applicationDeadline" type="date" onChange={handleChange} className="input" required />
        <input name="postDate" type="date" onChange={handleChange} className="input" required />
        <input name="postedUserEmail" placeholder="Posted User Email" type="email" onChange={handleChange} className="input" required />

        <button type="submit" disabled={loading} className="col-span-2 bg-blue-600 text-white p-2 rounded mt-4">
          {loading ? "Adding..." : "Add Scholarship"}
        </button>
      </form>
    </div>
  );
};

export default AddScholarship;
