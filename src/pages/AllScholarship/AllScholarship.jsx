import React, { useState, useMemo } from "react";
import { useLoaderData } from "react-router";
import ScholarshipCard from "./ScholarshipCard";
import { motion } from "framer-motion";

const AllScholarship = () => {
  const scholarships = useLoaderData();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(scholarships || []);
  const [sortOrder, setSortOrder] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Handle search
  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredData(scholarships);
      setCurrentPage(1);
      return;
    }

    const lowerSearch = searchTerm.toLowerCase();
    const filtered = scholarships.filter(
      (item) =>
        item.scholarshipName?.toLowerCase().includes(lowerSearch) ||
        item.universityName?.toLowerCase().includes(lowerSearch) ||
        item.degree?.toLowerCase().includes(lowerSearch)
    );

    setFilteredData(filtered);
    setCurrentPage(1);
  };

  // Handle sorting by price
  const sortedData = useMemo(() => {
    if (!sortOrder) return filteredData;
    const copy = [...filteredData];
    if (sortOrder === "asc") {
      return copy.sort((a, b) => (a.tuitionFees || 0) - (b.tuitionFees || 0));
    }
    if (sortOrder === "desc") {
      return copy.sort((a, b) => (b.tuitionFees || 0) - (a.tuitionFees || 0));
    }
    return copy;
  }, [filteredData, sortOrder]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-8">
      {/* Search + Sorting */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <div className="flex w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by scholarship, university or degree"
            className="flex-1 px-4 py-3 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#22A3D1] shadow-sm transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-[#22A3D1] text-white rounded-r-lg hover:bg-[#1b8bb8] shadow-md transition font-medium"
          >
            Search
          </button>
        </div>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A3D1] shadow-sm transition"
        >
          <option value="">Sort by Tuition Fee</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>

      {/* Scholarships Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {currentItems.length > 0 ? (
          currentItems.map((scholar, index) => (
            <motion.div
              key={scholar._id || index}
              whileHover={{ scale: 1.03 }}
              className="transition"
            >
              <ScholarshipCard scholar={scholar} />
            </motion.div>
          ))
        ) : (
          <p className="text-center text-red-500 col-span-3">
            No scholarships found.
          </p>
        )}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2 flex-wrap">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-md border font-medium transition ${
                page === currentPage
                  ? "bg-[#22A3D1] text-white shadow-md"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllScholarship;
