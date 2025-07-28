import React from 'react';
import { useLoaderData } from 'react-router'; // ✅ ঠিক রাউটার থেকে ইমপোর্ট করো
import ScholarshipCard from './ScholarshipCard';

const AllScholarship = () => {
  const data = useLoaderData();
  console.log('Loader data:', data);

  const scholarships = data?.Scholarships || []; // ✅ ডাটা থেকে Scholarships অ্যারে বের করো

  if (scholarships.length === 0) {
    return (
      <div className="text-center text-red-500 font-semibold text-lg my-10">
        🚫 No scholarship data found!
      </div>
    );
  }

  return (
    <div className="grid gap-6 p-6 grid-cols-1 md:grid-cols-2">
      {scholarships.map((scholar, idx) => (
        <ScholarshipCard key={idx} scholar={scholar} />
      ))}
    </div>
  );
};

export default AllScholarship;
