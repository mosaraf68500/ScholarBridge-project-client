import React from 'react';
import { useLoaderData } from 'react-router';
import ScholarshipCard from './ScholarshipCard';

const AllScholarship = () => {
    const scholarships = useLoaderData();
    console.log("Scholarship data:", scholarships);
    console.log("Is Array:", Array.isArray(scholarships));

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {Array.isArray(scholarships) && scholarships.length > 0 ? (
                scholarships.map((scholar, index) => (
                    <ScholarshipCard key={scholar._id || index} scholar={scholar} />
                ))
            ) : (
                <p className="text-center text-red-500">No data found</p>
            )}
        </div>
    );
};

export default AllScholarship;
