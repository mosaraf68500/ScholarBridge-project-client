import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import {
  GraduationCap,
  Tag,
  MapPin,
  Calendar,
  BookOpen,
  DollarSign,
  Star,
} from "lucide-react";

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
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-10">
        Top Scholarships
      </h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading scholarships...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {scholarships.map((scholarship) => (
            <div
              key={scholarship._id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={scholarship.universityLogo || scholarship.image}
                alt={scholarship.universityName}
                className="w-full h-52 object-cover"
              />
              <div className="p-5 space-y-2">
                <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#22A3D1]" />{" "}
                  {scholarship.universityName}
                </h3>

                {/* <p className="flex items-center gap-2 text-gray-600">
                  <Tag className="w-4 h-4 text-[#22A3D1]" />{" "}
                  <strong>Category:</strong> {scholarship.scholarshipCategory}
                </p> */}

                {/* <p className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 text-[#22A3D1]" />{" "}
                  <strong>Location:</strong> {scholarship.universityCity},{" "}
                  {scholarship.universityCountry}
                </p> */}

                <p className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4 text-[#22A3D1]" />{" "}
                  <strong>Deadline:</strong> {scholarship.applicationDeadline}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <BookOpen className="w-4 h-4 text-[#22A3D1]" />{" "}
                  <strong>Subject:</strong> {scholarship.subjectCategory}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="w-4 h-4 text-[#22A3D1]" />{" "}
                  <strong>Application Fees:</strong> ${scholarship.applicationFees}
                </p>

                {/* <p className="flex items-center gap-2 text-gray-600">
                  <Star className="w-4 h-4 text-[#22A3D1]" />{" "}
                  <strong>Rating:</strong> {getAverageRating(scholarship.ratings)}
                </p> */}

                <div className="pt-3">
                  <Link
                    to={`/details/${scholarship._id}`}
                    className="inline-block w-full text-center px-4 py-2 bg-[#22A3D1] hover:bg-[#1d8bb8] text-white font-medium rounded-md transition-colors duration-300"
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
      <div className="mt-12 text-center">
        <Link
          to="/allScholarship"
          className="px-8 py-3 bg-[#22A3D1] hover:bg-[#1d8bb8] text-white font-semibold rounded-lg transition-colors duration-300"
        >
          View All Scholarships
        </Link>
      </div>
    </section>
  );
};

export default TopScholarships;
