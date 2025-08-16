import React, { useState, useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router";
import {
  FaUniversity,
  FaTag,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaBookOpen,
  FaInfoCircle,
  FaMoneyBillWave,
  FaRegCalendarCheck,
  FaCoins,
  FaFileInvoiceDollar,
  FaCheckCircle,
  FaArrowLeft,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";
import { motion } from "framer-motion"; // Animation library

const DetailsScholarship = () => {
  const scholarship = useLoaderData();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const reviews = scholarship.reviews || [];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePayment = (id) => {
    navigate(`/payment/${id}`);
  };

  const LabelWithIcon = ({ icon: Icon, text }) => (
    <motion.p
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-2 font-semibold text-gray-800"
    >
      <Icon className="text-[#22A3D1]" /> {text}
    </motion.p>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-6xl mx-auto my-8 px-4"
    >
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-2 text-[#22A3D1] font-semibold hover:underline"
      >
        <FaArrowLeft /> Back
      </button>

      {/* University Image */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full mb-6 relative"
      >
        {scholarship.universityImage || scholarship.universityLogo ? (
          <img
            src={scholarship.universityImage || scholarship.universityLogo}
            alt={scholarship.universityName || "University Image"}
            className="w-full h-96 object-cover rounded-lg shadow-lg border border-gray-200 hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <p className="text-gray-400 italic text-center py-24 border border-gray-200 rounded-lg">
            No university image available
          </p>
        )}

        {/* Optional New Badge */}
        {new Date() - new Date(scholarship.postDate) < 604800000 && (
          <span className="absolute top-4 left-4 bg-[#22A3D1] text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
            New
          </span>
        )}
      </motion.div>

      {/* Scholarship Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-xl shadow-lg p-6 space-y-5 hover:shadow-2xl transition-shadow duration-300"
      >
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <FaUniversity className="text-[#22A3D1]" /> {scholarship.universityName}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <LabelWithIcon
            icon={FaTag}
            text={`Category: ${scholarship.scholarshipCategory}`}
          />
          <LabelWithIcon
            icon={FaMapMarkerAlt}
            text={`Location: ${scholarship.universityCountry}, ${scholarship.universityCity}`}
          />
          <LabelWithIcon
            icon={FaCalendarAlt}
            text={`Application Deadline: ${scholarship.applicationDeadline}`}
          />
          <LabelWithIcon
            icon={FaBookOpen}
            text={`Subject Name: ${scholarship.subjectName}`}
          />
          {scholarship.stipend && (
            <LabelWithIcon icon={FaCoins} text={`Stipend: ${scholarship.stipend}`} />
          )}
          <LabelWithIcon
            icon={FaRegCalendarCheck}
            text={`Post Date: ${scholarship.postDate}`}
          />
          <LabelWithIcon
            icon={FaMoneyBillWave}
            text={`Service Charge: ${scholarship.serviceCharge}`}
          />
          <LabelWithIcon
            icon={FaFileInvoiceDollar}
            text={`Application Fees: ${scholarship.applicationFees}`}
          />
        </div>

        <div className="mt-4">
          <p className="flex items-center gap-2 font-semibold text-gray-800 mb-1">
            <FaInfoCircle className="text-[#22A3D1]" /> Description:
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-700 ml-6"
          >
            {scholarship.scholarshipDescription}
          </motion.p>
        </div>

        <button
          type="button"
          className="mt-4 flex items-center gap-2 px-6 py-3 bg-[#22A3D1] text-white font-semibold rounded-lg hover:bg-[#1b8bb8] transition duration-300 shadow-md hover:shadow-lg"
          onClick={() => handlePayment(scholarship._id)}
        >
          <FaCheckCircle /> Apply Scholarship
        </button>
      </motion.div>

      {/* Reviews Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Reviews</h2>

        {reviews.length === 0 ? (
          <p className="text-gray-600 italic">No reviews yet.</p>
        ) : (
          <div className="relative w-full max-w-4xl mx-auto">
            {/* Review Card */}
            <motion.div
              key={currentIndex}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="border rounded-xl p-6 shadow-md flex flex-col md:flex-row gap-4 items-center border-gray-200"
            >
              <img
                src={reviews[currentIndex].reviewerImage}
                alt={reviews[currentIndex].reviewerName}
                className="w-24 h-24 rounded-full object-cover border-2 border-[#22A3D1]"
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <FaUniversity className="text-[#22A3D1]" />{" "}
                  {reviews[currentIndex].reviewerName}
                </h3>
                <p className="text-sm text-gray-500">
                  {new Date(reviews[currentIndex].reviewDate).toLocaleDateString()}
                </p>
                <p className="text-yellow-500 font-bold flex gap-1">
                  {Array(reviews[currentIndex].ratingPoint)
                    .fill(0)
                    .map((_, i) => (
                      <FaStar key={i} />
                    ))}
                </p>
                <p className="mt-2 text-gray-700">{reviews[currentIndex].reviewerComments}</p>
              </div>
            </motion.div>

            {/* Carousel Controls */}
            {reviews.length > 1 && (
              <div className="flex justify-between mt-4 max-w-4xl mx-auto">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-2 px-4 py-2 bg-[#22A3D1] hover:bg-[#1b8bb8] text-white font-semibold rounded-lg transition duration-300 shadow-md"
                >
                  <FaArrowLeft /> Previous
                </button>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-4 py-2 bg-[#22A3D1] hover:bg-[#1b8bb8] text-white font-semibold rounded-lg transition duration-300 shadow-md"
                >
                  Next <FaArrowRight />
                </button>
              </div>
            )}

            {/* Carousel Dots */}
            {reviews.length > 1 && (
              <div className="flex justify-center mt-3 gap-2">
                {reviews.map((_, index) => (
                  <span
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "bg-[#22A3D1]" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default DetailsScholarship;
