// ScholarshipBanner.jsx
import React from 'react'; 
import photo from "../../../assets/Screenshot_8.png"

const ScholarshipBanner = () => {
  return (
    <div className="bg-gray-100 p-6 rounded-xl flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
      {/* Left image */}
      <div className="flex-shrink-0">
        <img
          src={photo}// update this path based on your image location
          alt="Studyportals Scholarship"
          className="w-64"
        />
      </div>

      {/* Text content */}
      <div className="text-center lg:text-left flex-1">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
          Win a <span className="text-[#22A3D1]">€10,000 Scholarship!</span>
        </h2>
        <p className="text-gray-700 mt-2 text-sm lg:text-md">
          Embark on your journey with the Studyportals Scholarship! We're giving away a total of 20,000 euros to help you achieve your dream of studying abroad.
        </p>
      </div>

      {/* Apply button */}
      <div className="flex-shrink-0">
        <button className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-md flex items-center gap-2 transition">
          Apply
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default ScholarshipBanner;
