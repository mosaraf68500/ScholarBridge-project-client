import React from "react";

const stories = [
  {
    id: 1,
    name: "Ayesha Rahman",
    country: "Bangladesh → Canada",
    university: "University of Toronto",
    message:
      "ScholarBridge helped me find the perfect scholarship in Canada. I wouldn’t have made it without their tips and resources!",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Md. Hasan Ali",
    country: "Bangladesh → Germany",
    university: "TU Munich",
    message:
      "Thanks to ScholarBridge, I secured the DAAD scholarship. Their database is super organized and easy to follow.",
    image:
      "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 3,
    name: "Nusrat Jahan",
    country: "Bangladesh → UK",
    university: "University of Oxford",
    message:
      "I found the Chevening scholarship through ScholarBridge. Their guidance gave me confidence at every step!",
    image:
      "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const SuccessStories = () => {
  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Success Stories from Our Scholars
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div
              key={story.id}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-20 h-20 rounded-full mb-4 object-cover border-2 border-[#22A3D1]"
                />
                <h3 className="text-xl font-semibold text-gray-800">
                  {story.name}
                </h3>
                <p className="text-sm text-gray-500">{story.country}</p>
                <p className="text-sm text-gray-500 mb-3 italic">
                  {story.university}
                </p>
                <p className="text-gray-700 text-sm">{story.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
