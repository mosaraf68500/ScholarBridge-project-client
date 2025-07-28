import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import ScholarshipCard from './ScholarshipCard';

const AllScholarship = () => {
    const scholarships = useLoaderData();

    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState(scholarships || []);

    const handleSearch = () => {
        if (!searchTerm.trim()) {
            setFilteredData(scholarships);
            return;
        }

        const lowerSearch = searchTerm.toLowerCase();
        const filtered = scholarships.filter((item) =>
            item.scholarshipName?.toLowerCase().includes(lowerSearch) ||
            item.universityName?.toLowerCase().includes(lowerSearch) ||
            item.degree?.toLowerCase().includes(lowerSearch)
        );
        setFilteredData(filtered);
    };

    return (
        <div className="p-6">
            {/* Search Box */}
            <div className="my-10 flex flex-col justify-center sm:flex-row items-center gap-3">
                <input
                    type="text"
                    placeholder="Search by scholarship, university or degree"
                    className="w-full sm:w-96 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                    onClick={handleSearch}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                    Search
                </button>
            </div>

            {/* Scholarships Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.isArray(filteredData) && filteredData.length > 0 ? (
                    filteredData.map((scholar, index) => (
                        <ScholarshipCard key={scholar._id || index} scholar={scholar} />
                    ))
                ) : (
                    <p className="text-center text-red-500 col-span-3">No data found</p>
                )}
            </div>
        </div>
    );
};

export default AllScholarship;
