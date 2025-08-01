import React, { useState } from "react";

const ReviewModal = ({ app, onClose, onSubmitReview }) => {
  const [review, setReview] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!review.trim()) return;

    onSubmitReview(app._id, review); // ID আর review পাঠানো হচ্ছে parent এ
    setReview(""); // Clear textarea
    onClose(); // Modal বন্ধ
  };

  if (!app) return null; // যদি app না থাকে তাহলে কিছু দেখাবে না

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-600 hover:text-black text-xl"
        >
          ✕
        </button>
        <h2 className="text-xl font-bold mb-4">Write Review for {app.userName}</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={5}
            placeholder="Write your review here..."
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
