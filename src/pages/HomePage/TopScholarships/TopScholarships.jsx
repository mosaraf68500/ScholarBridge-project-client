import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const TopScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        const response = await axios.get(
          "https://scholarship-budge-server.vercel.app/find-all-scholarship"
        );
        const allData = response.data;

        const cleaned = allData.map((item) => ({
          ...item,
          applicationFees: parseFloat(item.applicationFees || "0"),
          postDate: new Date(item.postDate),
        }));

        const sorted = cleaned.sort((a, b) => {
          if (a.applicationFees === b.applicationFees) {
            return b.postDate - a.postDate;
          }
          return a.applicationFees - b.applicationFees;
        });

        const top6 = sorted.slice(0, 6);
        setScholarships(top6);
      } catch (err) {
        console.error("Error fetching scholarships:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchScholarships();
  }, []);

  const getAverageRating = (ratings = []) => {
    if (!ratings.length) return "N/A";
    const sum = ratings.reduce((acc, curr) => acc + parseFloat(curr), 0);
    return (sum / ratings.length).toFixed(1);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
        Top Scholarships
      </h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading scholarships...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((scholarship) => (
            <div
              key={scholarship._id}
              className="bg-white shadow-md rounded-lg overflow-hidden "
            >
              <img
                src={scholarship.universityLogo || scholarship.image}
                alt={scholarship.universityName}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 space-y-1 text-sm text-gray-700">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  🎓 {scholarship.universityName}
                </h3>
                <p>
                  🏷️ <strong>Category:</strong>{" "}
                  {scholarship.scholarshipCategory}
                </p>
                <p>
                  🌍 <strong>Location:</strong> {scholarship.universityCountry},{" "}
                  {scholarship.universityCity}
                </p>
                <p>
                  📅 <strong>Deadline:</strong>{" "}
                  {scholarship.applicationDeadline}
                </p>
                <p>
                  📚 <strong>Subject:</strong> {scholarship.subjectCategory}
                </p>
                <p>
                  💰 <strong>Application Fees:</strong> $
                  {scholarship.applicationFees}
                </p>
                <p>
                  ⭐ <strong>Rating:</strong>{" "}
                  {getAverageRating(scholarship.ratings)}
                </p>
                <div className="pt-3">
                  <Link
                    to={`/details/${scholarship._id}`}
                    className="inline-block px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-md"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* All Scholarship Button */}
      <div className="mt-10 text-center">
        <Link
          to="/allScholarship"
          className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-md"
        >
          View All Scholarships
        </Link>
      </div>
    </section>
  );
};

export default TopScholarships;
