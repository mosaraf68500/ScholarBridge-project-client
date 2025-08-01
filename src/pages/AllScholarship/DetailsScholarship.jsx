import React, { useState } from "react";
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
} from "react-icons/fa";

const DetailsScholarship = () => {
  const scholarship = useLoaderData();
  const navigate = useNavigate();

  console.log(scholarship)

  const [currentIndex, setCurrentIndex] = useState(0);
  const reviews = scholarship.reviews || [];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  // Icon + Label component for reuse
  const LabelWithIcon = ({ icon: Icon, text }) => (
    <p className="flex items-center gap-2 font-semibold text-gray-800">
      <Icon className="text-purple-400" /> {text}
    </p>
  );

  const handlePayment =(id)=>{
     navigate(`/payment/${id}`);

  }

  return (
    <div className="max-w-4xl my-6  mx-auto p-6  rounded-lg shadow-lg">
      {/* Scholarship Details */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 border-b pb-6 mb-6 border-purple-200">
        {/* University Image/Logo */}
       <div className="flex-1">
  {(scholarship.universityImage || scholarship.universityLogo) ? (
    <img
      src={scholarship.universityImage || scholarship.universityLogo}
      alt={scholarship.universityName || "University Image"}
      className="object-contain rounded-md shadow-md border border-purple-200"
    />
  ) : (
    <p className="text-gray-400 italic">No university image available</p>
  )}
</div>


        {/* Details */}
        <div className="flex-1 text-gray-900 space-y-4">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <FaUniversity className="text-purple-500" />{" "}
            {scholarship.universityName}
          </h1>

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

          <div className="mt-2">
            <p className="flex items-center gap-2 font-semibold text-gray-800">
              <FaInfoCircle className="text-purple-400" /> Description:
            </p>
            <p className="ml-7">{scholarship.scholarshipDescription}</p>
          </div>

          {scholarship.stipend && (
            <LabelWithIcon
              icon={FaCoins}
              text={`Stipend: ${scholarship.stipend}`}
            />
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

          <button
            type="button"
            className="mt-4 flex items-center gap-2 px-6 py-2 bg-purple-200 text-purple-700 rounded hover:bg-purple-300 transition"
            onClick={() => handlePayment(scholarship._id)}
          >
            <FaCheckCircle />
            Apply Scholarship
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-gray-600 italic">No reviews yet.</p>
        ) : (
          <div className="relative w-full max-w-xl mx-auto">
            {/* Review Card */}
            <div className="border rounded-lg p-6 shadow-md flex flex-col md:flex-row gap-4 items-center border-purple-200">
              <img
                src={reviews[currentIndex].reviewerImage}
                alt={reviews[currentIndex].reviewerName}
                className="w-20 h-20 rounded-full object-cover border-2 border-purple-300"
              />
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <FaUniversity className="text-purple-400" />{" "}
                  {reviews[currentIndex].reviewerName}
                </h3>
                <p className="text-sm text-gray-500">
                  {new Date(
                    reviews[currentIndex].reviewDate
                  ).toLocaleDateString()}
                </p>
                <p className="text-yellow-500 font-bold">
                  {"⭐".repeat(reviews[currentIndex].ratingPoint)}
                </p>
                <p className="mt-2 text-gray-700">
                  {reviews[currentIndex].reviewerComments}
                </p>
              </div>
            </div>

            {/* Carousel Controls */}
            {reviews.length > 1 && (
              <div className="flex justify-between mt-4 max-w-xl mx-auto">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 bg-purple-200 hover:bg-purple-300 rounded px-4 py-2 text-purple-700 font-semibold transition"
                >
                  <FaArrowLeft /> Previous
                </button>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1 bg-purple-200 hover:bg-purple-300 rounded px-4 py-2 text-purple-700 font-semibold transition"
                >
                  Next <FaArrowRight />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsScholarship;
