import React, { useState } from "react";

const scholarshipTips = [
  {
    id: 1,
    title: "How to Write a Winning Motivation Letter?",
    shortDesc: "A step-by-step guide to craft a powerful motivation letter.",
    fullDesc:
      "To write a winning motivation letter, focus on your goals, highlight your achievements, and tailor it specifically to the scholarship criteria. Make it personal and clear.",
  },
  {
    id: 2,
    title: "10 Fully Funded Scholarships for 2025 You Shouldn’t Miss!",
    shortDesc: "A curated list of upcoming scholarships for all degree levels.",
    fullDesc:
      "Check out scholarships from top universities worldwide covering tuition fees, living expenses, and travel grants.",
  },
  {
    id: 3,
    title: "Tips for Acing Scholarship Interviews",
    shortDesc: "Prepare smartly to impress your interviewers.",
    fullDesc:
      "Research the scholarship provider, practice common questions, dress professionally, and be honest about your aspirations.",
  },
  {
    id: 4,
    title: "Scholarship Application Deadlines You Must Know",
    shortDesc: "Never miss a deadline with this essential calendar.",
    fullDesc:
      "Create a timeline of all application deadlines, prepare documents early, and submit your application at least a week in advance.",
  },
  {
    id: 5,
    title: "Building a Strong CV for Scholarships",
    shortDesc: "Highlight your skills and achievements effectively.",
    fullDesc:
      "Focus on academic achievements, extracurricular activities, volunteering, and relevant work experience to make your CV stand out.",
  },
  {
    id: 6,
    title: "Common Scholarship Application Mistakes to Avoid",
    shortDesc: "Ensure your application is flawless.",
    fullDesc:
      "Avoid late submissions, incomplete forms, generic essays, and forgetting to proofread your application carefully.",
  },
];

const ScholarshipNews = () => {
  const [selectedTip, setSelectedTip] = useState(null);

  return (
    <section className="py-10 px-4 bg-white max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Latest Scholarship News & Tips
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarshipTips.map((tip) => (
          <div
            key={tip.id}
            className="bg-[#f1f5f9] p-6 rounded-lg hover:shadow-lg transition cursor-pointer"
            onClick={() => setSelectedTip(tip)}
          >
            <h3 className="text-xl font-semibold text-green-600 mb-2">{tip.title}</h3>
            <p className="text-gray-700">{tip.shortDesc}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedTip(tip);
              }}
              className="mt-3 text-sm text-green-700 hover:underline"
            >
              Read more →
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedTip && (
        <div
          className="fixed inset-0 flex justify-center items-center z-50"
          onClick={() => setSelectedTip(null)}
        >
          <div
            className="bg-white rounded-lg max-w-lg p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4 text-green-700">{selectedTip.title}</h3>
            <p className="text-gray-800 mb-6">{selectedTip.fullDesc}</p>
            <button
              onClick={() => setSelectedTip(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold text-xl"
              aria-label="Close Modal"
            >
              &times;
            </button>
            <button
              onClick={() => setSelectedTip(null)}
              className="mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ScholarshipNews;
