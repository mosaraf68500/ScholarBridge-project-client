import React, { useState, useEffect } from "react";

const EditModal = ({ isOpen, onClose, app, onSubmit }) => {
  const [formData, setFormData] = useState({});
  console.log(app)

  useEffect(() => {
    if (app) {
      console.log("Received app:", app);
      setFormData({ ...app }); // shallow copy, to edit safely
    }
  }, [app]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  if (!isOpen || !formData) return null;

  const inputFields = [
    { name: "userName", label: "User Name" },
    { name: "userEmail", label: "User Email" },
    { name: "university", label: "University" },
    { name: "address", label: "Address" },
    { name: "subjectCategory", label: "Subject Category" },
    { name: "degree", label: "Degree" },
    { name: "sscResult", label: "SSC Result" },
    { name: "hscResult", label: "HSC Result" },
    { name: "studyGap", label: "Study Gap" },
    { name: "Application", label: "Application Fee" },
    { name: "Service", label: "Service Charge" },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Edit Application</h2>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[80vh] overflow-y-auto pr-2">
          {inputFields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700">
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={formData[field.name] || ""}
                onChange={handleChange}
                className="border w-full px-3 py-2 rounded mt-1 text-sm"
              />
            </div>
          ))}

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-sm rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
