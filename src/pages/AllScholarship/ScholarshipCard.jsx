import React from "react";
import {
  FaMapMarkerAlt,
  FaBook,
  FaMoneyBillAlt,
  FaCalendarAlt,
  FaUniversity,
  FaStar,
} from "react-icons/fa";
import { Info } from "lucide-react";
import { Link } from "react-router"; // make sure to use react-router-dom
import { motion } from "framer-motion";

const ScholarshipCard = ({ scholar }) => {
  const {
    universityName,
    universityCountry,
    universityCity,
    subjectCategory,
    scholarshipCategory,
    applicationFees,
    applicationDeadline,
    rating,
    universityLogo,
    _id,
  } = scholar;

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg overflow-hidden transition hover:shadow-2xl hover:scale-105 duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Image section */}
      <div className="w-full h-64">
        <img
          src={universityLogo || "https://via.placeholder.com/300x200"}
          alt={universityName}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content section */}
      <div className="p-5 flex flex-col justify-between">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-3">
          <FaUniversity className="text-[#22A3D1]" />
          {universityName}
        </h2>

        <ul className="space-y-2 text-gray-700 text-sm">
          {/* <li className="flex items-center gap-2">
            <FaBook className="text-[#22A3D1]" />
            <span><strong>Scholarship:</strong> {scholarshipCategory}</span>
          </li> */}
          {/* <li className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-[#22A3D1]" />
            <span><strong>Location:</strong> {universityCity}, {universityCountry}</span>
          </li> */}
          <li className="flex items-center gap-2">
            <FaCalendarAlt className="text-[#22A3D1]" />
            <span><strong>Deadline:</strong> {applicationDeadline}</span>
          </li>
          <li className="flex items-center gap-2">
            <FaBook className="text-[#22A3D1]" />
            <span><strong>Subject:</strong> {subjectCategory}</span>
          </li>
          <li className="flex items-center gap-2">
            <FaMoneyBillAlt className="text-[#22A3D1]" />
            <span><strong>Application Fee:</strong> ${applicationFees}</span>
          </li>
          {rating && (
            <li className="flex items-center gap-2">
              <FaStar className="text-yellow-400" />
              <span><strong>Rating:</strong> {rating.toFixed(1)} ⭐</span>
            </li>
          )}
        </ul>

        {/* Details button */}
        <div className="mt-5">
          <Link
            to={`/details/${_id}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2 bg-[#22A3D1] hover:bg-[#1b8bb8] text-white font-medium rounded-lg transition duration-200"
          >
            <Info className="w-4 h-4" />
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ScholarshipCard;
