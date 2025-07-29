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
import { Link } from "react-router"; // ✅ make sure to use 'react-router-dom'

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
    <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden transition hover:shadow-xl duration-300">
      {/* Image section */}
      <div className="w-full md:w-1/2 h-64 md:h-auto">
        <img
          src={universityLogo || "https://via.placeholder.com/300x200"}
          alt={universityName}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content section */}
      <div className="w-full md:w-1/2 p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-2">
            <FaUniversity className="text-[#955cf7]" />
            {universityName}
          </h2>

          <ul className="space-y-1 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <FaBook className="text-[#A884E7]" />
              <span><strong>Scholarship:</strong> {scholarshipCategory}</span>
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#A884E7]" />
              <span><strong>Location:</strong> {universityCity}, {universityCountry}</span>
            </li>
            <li className="flex items-center gap-2">
              <FaCalendarAlt className="text-[#A884E7]" />
              <span><strong>Deadline:</strong> {applicationDeadline}</span>
            </li>
            <li className="flex items-center gap-2">
              <FaBook className="text-[#A884E7]" />
              <span><strong>Subject:</strong> {subjectCategory}</span>
            </li>
            <li className="flex items-center gap-2">
              <FaMoneyBillAlt className="text-[#A884E7]" />
              <span><strong>Application Fee:</strong> ${applicationFees}</span>
            </li>
            {rating && (
              <li className="flex items-center gap-2">
                <FaStar className="text-[#f7b500]" />
                <span><strong>Rating:</strong> {rating.toFixed(1)} ⭐</span>
              </li>
            )}
          </ul>
        </div>

        {/* Details button */}
        <div className="mt-4">
          <Link
            to={`/details/${_id}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#955cf7] hover:bg-[#7e46e3] text-white text-sm font-medium rounded-lg transition duration-200"
          >
            <Info className="w-4 h-4" />
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipCard;
