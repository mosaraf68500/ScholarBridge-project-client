import React from "react";

const experts = [
  {
    id: 1,
    name: "Dr. Sarah Karim",
    title: "PhD in Education Policy | Harvard University",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
    bio: "Expert in international scholarships and higher education policy. She has helped 200+ students secure fully funded scholarships.",
  },
  {
    id: 2,
    name: "Professor A. H. Anwar",
    title: "Former DAAD Scholar | TU Berlin",
    image: "https://randomuser.me/api/portraits/men/23.jpg",
    bio: "Over 10 years of experience guiding Bangladeshi students to Germany. Specializes in SOP writing and visa preparation.",
  },
  {
    id: 3,
    name: "Nabila Tasnim",
    title: "Chevening Scholar | University of Oxford",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    bio: "Mentor and trainer for UK scholarship applicants. Runs online bootcamps and 1-on-1 mentorship sessions.",
  },
];

const OurExperts = () => {
  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Meet Our Advisors & Experts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="bg-white rounded-lg shadow hover:shadow-lg p-6 transition"
            >
              <img
                src={expert.image}
                alt={expert.name}
                className="w-24 h-24 mx-auto rounded-full border-2 border-green-500 object-cover mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800">{expert.name}</h3>
              <p className="text-sm text-[#22A3D1] mb-2 italic">{expert.title}</p>
              <p className="text-gray-600 text-sm">{expert.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurExperts;
