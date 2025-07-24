import Swal from "sweetalert2";

const mockReviews = [
  {
    _id: "r1",
    scholarship: "AI Research",
    university: "MIT",
    comment: "Great experience",
    date: "2024-02-01",
  },
];

const MyReviews = () => {
  const handleDelete = (id) => {
    Swal.fire("Deleted", "Review deleted", "success");
    // API call
  };

  const handleEdit = (review) => {
    // Open modal for edit
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">My Reviews</h2>
      <table className="table-auto w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th>Scholarship</th>
            <th>University</th>
            <th>Comment</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {mockReviews.map((review) => (
            <tr key={review._id} className="text-center border-t">
              <td>{review.scholarship}</td>
              <td>{review.university}</td>
              <td>{review.comment}</td>
              <td>{review.date}</td>
              <td>
                <button onClick={() => handleEdit(review)} className="btn btn-sm btn-warning mr-2">Edit</button>
                <button onClick={() => handleDelete(review._id)} className="btn btn-sm btn-error">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyReviews;
