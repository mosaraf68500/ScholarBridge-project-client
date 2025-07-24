import { useState } from "react";

const ReviewModal = ({ isOpen, onClose, app }) => {
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  if (!isOpen || !app) return null;

  const handleSubmit = () => {
    // API call here
    console.log({ rating, comment, scholarship: app.subject });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-[400px]">
        <h2 className="text-lg font-bold mb-4">Add Review</h2>
        <p className="text-sm mb-2">University: {app.university}</p>
        <input
          type="number"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          placeholder="Rating"
          className="input w-full mb-3"
        />
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Comment"
          className="textarea w-full mb-3"
        ></textarea>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="btn">Cancel</button>
          <button onClick={handleSubmit} className="btn btn-primary">Submit</button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
