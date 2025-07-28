import React from 'react';
import {
  FaUniversity,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaListAlt,
  FaDollarSign,
  FaStar,
  FaInfoCircle,
} from 'react-icons/fa';

// Individual Card Component
const ScholarshipCard = ({ scholar }) => {
  const {
    universityName,
    universityCountry,
    universityCity,
    universityLogo, // image/logo url
    scholarshipCategory,
    subjectCategory,
    applicationFees,
    applicationDeadline,
    review = [], // array of numbers like [4, 5, 3]
  } = scholar;

  const averageRating =
    review.length > 0
      ? (review.reduce((sum, r) => sum + r, 0) / review.length).toFixed(1)
      : 'N/A';

  return (
    <div className="bg-white shadow-md rounded-2xl overflow-hidden flex flex-col sm:flex-row p-4 hover:shadow-lg transition">
      <img
        src={universityLogo}
        alt={universityName}
        className="w-full sm:w-48 h-48 object-cover rounded-lg border border-green-300"
      />
      <div className="sm:ml-6 mt-4 sm:mt-0 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold flex items-center gap-2 text-gray-800">
            <FaUniversity className="text-green-600" /> {universityName}
          </h2>

          <p className="text-gray-600 flex items-center gap-2">
            <FaListAlt className="text-green-600" />
            <strong>Scholarship:</strong> {scholarshipCategory}
          </p>

          <p className="text-gray-600 flex items-center gap-2">
            <FaMapMarkerAlt className="text-green-600" />
            <strong>Location:</strong> {universityCity}, {universityCountry}
          </p>

          <p className="text-gray-600 flex items-center gap-2">
            <FaCalendarAlt className="text-green-600" />
            <strong>Deadline:</strong> {applicationDeadline}
          </p>

          <p className="text-gray-600 flex items-center gap-2">
            <FaListAlt className="text-green-600" />
            <strong>Subject:</strong> {subjectCategory}
          </p>

          <p className="text-gray-600 flex items-center gap-2">
            <FaDollarSign className="text-green-600" />
            <strong>Application Fee:</strong> ${applicationFees}
          </p>

          <p className="text-gray-600 flex items-center gap-2">
            <FaStar className="text-yellow-500" />
            <strong>Rating:</strong> {averageRating}
          </p>
        </div>

        <div className="mt-4">
          <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md">
            <FaInfoCircle /> Details
          </button>
        </div>
      </div>
    </div>
  );
};

// Main List Component
const ScholarshipList = ({ scholarships }) => {
  if (!scholarships || scholarships.length === 0) {
    return (
      <p className="text-center text-red-500 font-semibold text-lg my-10">
        🚫 No scholarship data found!
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {scholarships.map((scholar) => (
        <ScholarshipCard key={scholar._id} scholar={scholar} />
      ))}
    </div>
  );
};

export default ScholarshipList;
