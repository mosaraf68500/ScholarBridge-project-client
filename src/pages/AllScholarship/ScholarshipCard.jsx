import { Info } from "lucide-react";
import React from "react";
import {
  FaMapMarkerAlt,
  FaBook,
  FaMoneyBillAlt,
  FaCalendarAlt,
  FaUniversity,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router";

const ScholarshipCard = ({ scholar }) => {
  const {
    universityName,
    universityCountry,
    universityCity,
    subjectCategory,
    scholarshipCategory,
    applicationFees,
    applicationDeadline,
    image,
    rating,
    _id
  } = scholar;

  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden p-4 gap-4">
      {/* Left side image */}
      <div className="md:w-1/3 w-full">
        <img
          src={image || "https://via.placeholder.com/150"}
          alt={universityName}
          className="w-full h-40 object-cover rounded-lg"
        />
      </div>

      {/* Right side text content */}
      <div className="md:w-2/3 w-full flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <FaUniversity className="text-[#A884E7]" />
            {universityName}
          </h2>

          <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
            <FaBook className="text-[#A884E7]" />
            <strong>Scholarship:</strong> {scholarshipCategory}
          </p>

          <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
            <FaMapMarkerAlt className="text-[#A884E7]" />
            <strong>Location:</strong> {universityCity}, {universityCountry}
          </p>

          <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
            <FaCalendarAlt className="text-[#A884E7]" />
            <strong>Deadline:</strong> {applicationDeadline}
          </p>

          <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
            <FaBook className="text-[#A884E7]" />
            <strong>Subject:</strong> {subjectCategory}
          </p>

          <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
            <FaMoneyBillAlt className="text-[#A884E7]" />
            <strong>Application Fees:</strong> ${applicationFees}
          </p>

          {rating && (
            <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
              <FaStar className="text-[#955cf7]" />
              <strong>Rating:</strong> {rating.toFixed(1)} ⭐
            </p>
          )}
        </div>

        <div className="mt-4">
          <Link
            to={`/details/${_id}`}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#955cf7] text-white text-sm font-medium rounded-lg hover:opacity-90 transition"
          >
            <Info className="w-4 h-4 text-white" />
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipCard;
