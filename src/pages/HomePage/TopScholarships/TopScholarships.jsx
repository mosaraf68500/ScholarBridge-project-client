import React from "react";
import { Link } from "react-router";

// Optional: you can also import data from another file
const topScholarships = [
  {
    id: 1,
    title: "Canada Full Funded Scholarship",
    country: "Canada",
    deadline: "2025-01-30",
    image: "https://i.ibb.co/tTG3QqDM/Fully-Funded-Scholarships-for-International-Students.webp",
  },
  {
    id: 2,
    title: "Germany DAAD Scholarship",
    country: "Germany",
    deadline: "2024-12-20",
    image: "https://img.freepik.com/free-vector/scholarship-banner-template-design_23-2149766982.jpg",
  },
  {
    id: 3,
    title: "UK Chevening Scholarship",
    country: "United Kingdom",
    deadline: "2024-11-10",
    image: "https://img.freepik.com/free-vector/flat-design-scholarship-banner-template_23-2149368783.jpg",
  },
  {
    id: 4,
    title: "USA Fulbright Scholarship",
    country: "USA",
    deadline: "2025-02-15",
    image: "https://img.freepik.com/free-vector/scholarship-banner-template_23-2149335714.jpg",
  },
  {
    id: 5,
    title: "Australia Research Scholarship",
    country: "Australia",
    deadline: "2025-03-01",
    image: "https://img.freepik.com/free-vector/college-scholarship-abstract-concept-vector-illustration_107173-28238.jpg",
  },
  {
    id: 6,
    title: "Japan MEXT Scholarship",
    country: "Japan",
    deadline: "2025-01-10",
    image: "https://img.freepik.com/free-vector/scholarship-concept-illustration_114360-8056.jpg",
  },
];

const TopScholarships = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
        Top Scholarships
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topScholarships.slice(0, 6).map((scholarship) => (
          <div
            key={scholarship.id}
            className="bg-white shadow-md rounded-lg overflow-hidden"
          >
            <img
              src={scholarship.image}
              alt={scholarship.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {scholarship.title}
              </h3>
              <p className="text-sm text-gray-500">
                Country: {scholarship.country}
              </p>
              <p className="text-sm text-gray-500">
                Deadline: {scholarship.deadline}
              </p>
              <Link
                to={`/scholarships/${scholarship.id}`}
                className="inline-block mt-3 text-green-600 font-medium hover:underline"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* All Scholarship Button */}
      <div className="mt-10 text-center">
        <Link
          to="/scholarships"
          className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-md"
        >
          View All Scholarships
        </Link>
      </div>
    </section>
  );
};

export default TopScholarships;
