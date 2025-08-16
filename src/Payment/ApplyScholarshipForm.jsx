import React, { useState, useContext, useEffect } from "react";
import { AuthContex } from "../Contex/AuthContex";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useParams, useNavigate } from "react-router";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { motion } from "framer-motion";

const inputVariant = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1, duration: 0.4 },
  }),
};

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
      Application: scholarship.applicationFees,
      Service: scholarship.serviceCharge,
      university: scholarship.universityName,
      category: scholarship.category,
      subjectCategory: scholarship.subjectCategory,
    };

    try {
      const res = await axiosSecure.post("/applied-scholarships", payload);

      if (res.data.insertedId) {
        Swal.fire({
          title: "Success!",
          text: "🎉 Application submitted successfully!",
          icon: "success",
          confirmButtonColor: "#22A3D1",
          confirmButtonText: "Go to Dashboard",
        }).then(() => navigate("/dashboardLayout"));
      } else {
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
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg space-y-6"
    >
      <h2 className="text-2xl font-bold text-center text-gray-800">
        Apply for Scholarship
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Column: Personal Info */}
        <motion.div className="space-y-4">
          {["phone", "photo", "address"].map((field, i) => (
            <motion.input
              key={field}
              custom={i}
              variants={inputVariant}
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={
                field === "phone"
                  ? "Phone Number"
                  : field === "photo"
                  ? "Photo URL"
                  : "Address"
              }
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition hover:scale-105"
            />
          ))}
          <motion.select
            custom={3}
            variants={inputVariant}
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition hover:scale-105"
          >
            <option value="" disabled>
              Select Gender
            </option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </motion.select>
        </motion.div>

        {/* Right Column: Academic Info */}
        <motion.div className="space-y-4">
          <motion.select
            custom={0}
            variants={inputVariant}
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition hover:scale-105"
          >
            <option value="" disabled>
              Applying Degree
            </option>
            <option value="Diploma">Diploma</option>
            <option value="Bachelor">Bachelor</option>
            <option value="Masters">Masters</option>
          </motion.select>

          {["sscResult", "hscResult"].map((field, i) => (
            <motion.input
              key={field}
              custom={i + 1}
              variants={inputVariant}
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={field === "sscResult" ? "SSC Result" : "HSC Result"}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition hover:scale-105"
            />
          ))}

          <motion.select
            custom={4}
            variants={inputVariant}
            name="studyGap"
            value={formData.studyGap}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A3D1] transition hover:scale-105"
          >
            <option value="">Study Gap (optional)</option>
            <option value="1 year">1 year</option>
            <option value="2 years">2 years</option>
            <option value="3+ years">3+ years</option>
          </motion.select>
        </motion.div>
      </div>

      {/* Scholarship Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-4 bg-gray-100 p-4 rounded-lg"
      >
        <input
          type="text"
          value={scholarship.universityName || ""}
          readOnly
          className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-600"
          placeholder="University Name"
        />
        <input
          type="text"
          value={scholarship.scholarshipCategory || ""}
          readOnly
          className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-600"
          placeholder="Scholarship Category"
        />
        <input
          type="text"
          value={scholarship.subjectCategory || ""}
          readOnly
          className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-600"
          placeholder="Subject Category"
        />
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="w-full py-3 bg-[#22A3D1] text-white font-semibold rounded-lg shadow-md hover:bg-[#1b8bb8] transition"
      >
        ✅ Confirm Application
      </motion.button>
    </motion.form>
  );
};

export default ApplyScholarshipForm;
