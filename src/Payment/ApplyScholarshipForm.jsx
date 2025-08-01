import React, { useState, useContext, useEffect } from "react";
import { AuthContex } from "../Contex/AuthContex";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useParams, useNavigate } from "react-router";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

const ApplyScholarshipForm = ({ transactionId }) => {
  const { user } = useContext(AuthContex);
  const { scholarshipId } = useParams();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [scholarship, setScholarship] = useState({});
  const [formData, setFormData] = useState({
    phone: "",
    photo: "",
    address: "",
    gender: "",
    degree: "",
    sscResult: "",
    hscResult: "",
    studyGap: "",
  });

  // Fetch scholarship info by ID
  useEffect(() => {
    axiosSecure
      .get(`/Scholarships/${scholarshipId}`)
      .then((res) => setScholarship(res.data))
      .catch(() => toast.error("Failed to load scholarship info"));
  }, [axiosSecure, scholarshipId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      userName: user?.displayName || "Anonymous",
      userEmail: user?.email || "unknown@example.com",
      user_id: user?.uid || "guest",
      scholarship_id: scholarshipId,
      transactionId,
      appliedDate: new Date(),
      status: "paid",
      Application:scholarship.applicationFees,
        Service:scholarship.serviceCharge,

      university: scholarship.universityName,
      category: scholarship.category,
      subjectCategory: scholarship.subjectCategory,
    };

    try {
      const res = await axiosSecure.post("/applied-scholarships", payload);

      if (res.data.insertedId) {
        // ✅ Success SweetAlert
        Swal.fire({
          title: "Success!",
          text: "🎉 Application submitted successfully!",
          icon: "success",
          confirmButtonText: "Go to Dashboard",
        }).then(() => {
          navigate("/dashboardLayout");
        });
      } else {
        // ❌ Failure SweetAlert
        Swal.fire({
          title: "Error!",
          text: "❌ Failed to submit application.",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Oops!",
        text: "⚠️ Something went wrong while applying.",
        icon: "error",
        confirmButtonText: "Try Again",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow space-y-4"
    >
      <h2 className="text-2xl font-bold text-center">Apply for Scholarship</h2>

      {/* Phone Number */}
      <input
        type="text"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Applicant's Phone Number"
        required
        className="input input-bordered w-full"
      />

      {/* Photo URL */}
      <input
        type="text"
        name="photo"
        value={formData.photo}
        onChange={handleChange}
        placeholder="Applicant Photo URL"
        required
        className="input input-bordered w-full"
      />

      {/* Address */}
      <input
        type="text"
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Address (Village, District, Country)"
        required
        className="input input-bordered w-full"
      />

      {/* Gender */}
      <select
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        required
        className="select select-bordered w-full"
      >
        <option value="" disabled>
          Select Gender
        </option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      {/* Degree */}
      <select
        name="degree"
        value={formData.degree}
        onChange={handleChange}
        required
        className="select select-bordered w-full"
      >
        <option value="" disabled>
          Applying Degree
        </option>
        <option value="Diploma">Diploma</option>
        <option value="Bachelor">Bachelor</option>
        <option value="Masters">Masters</option>
      </select>

      {/* SSC Result */}
      <input
        type="text"
        name="sscResult"
        value={formData.sscResult}
        onChange={handleChange}
        placeholder="SSC Result"
        required
        className="input input-bordered w-full"
      />

      {/* HSC Result */}
      <input
        type="text"
        name="hscResult"
        value={formData.hscResult}
        onChange={handleChange}
        placeholder="HSC Result"
        required
        className="input input-bordered w-full"
      />

      {/* Study Gap */}
      <select
        name="studyGap"
        value={formData.studyGap}
        onChange={handleChange}
        className="select select-bordered w-full"
      >
        <option value="">Study Gap (optional)</option>
        <option value="1 year">1 year</option>
        <option value="2 years">2 years</option>
        <option value="3+ years">3+ years</option>
      </select>

      {/* Read-Only Fields */}
      <input
        type="text"
        value={scholarship.universityName || ""}
        readOnly
        className="input input-bordered w-full bg-gray-100 text-gray-600"
        title="University Name"
        placeholder="University Name"
      />

      <input
        type="text"
        value={scholarship.scholarshipCategory || ""}
        readOnly
        className="input input-bordered w-full bg-gray-100 text-gray-600"
        title="Scholarship Category"
        placeholder="Scholarship Category"
      />

      <input
        type="text"
        value={scholarship.subjectCategory || ""}
        readOnly
        className="input input-bordered w-full bg-gray-100 text-gray-600"
        title="Subject Category"
        placeholder="Subject Category"
      />

      <button type="submit" className="btn btn-primary w-full">
        ✅ Confirm
      </button>
    </form>
  );
};

export default ApplyScholarshipForm;
