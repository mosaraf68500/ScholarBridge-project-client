import React from "react";

const videos = [
  {
    id: 1,
    title: "How to Apply for a Scholarship?",
    url: "https://www.youtube.com/embed/TNQUjUqR5x0",
  },
  {
    id: 2,
    title: "Write a Powerful Motivation Letter",
    url: "https://www.youtube.com/embed/9Hb5v9mm3OI",
  },
  {
    id: 3,
    title: "Scholarship Interview Tips & Tricks",
    url: "https://www.youtube.com/embed/3aPI7zUyx4A",
  },
];

const VideoTutorials = () => {
  return (
    <section className="bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          🎓 Video Guides & Tutorials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div key={video.id} className="bg-gray-100 rounded-lg p-4 shadow-md">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  className="w-full h-52 rounded-md"
                  src={video.url}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-lg font-semibold mt-4 text-gray-800">
                {video.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTutorials;
