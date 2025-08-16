import React from "react";

const videos = [
  {
    id: 1,
    title: "How to Apply for a Scholarship?",
    url: "https://youtu.be/kXgJei4u-TA?si=T37S_CO5c78vzvwz",
  },
  {
    id: 2,
    title: "Write a Powerful Motivation Letter",
    url: "https://youtu.be/3K2aK4HXKEo?si=NflehYmx_cDp8obT",
  },
  {
    id: 3,
    title: "Scholarship Interview Tips & Tricks",
    url: "https://youtu.be/-TW-mUU2tRE?si=cQz-smQkdo1wPfyN",
  },
];

// YouTube URL থেকে ভিডিও আইডি বের করে embed URL বানানোর ফাংশন
const getEmbedUrl = (url) => {
  const regex =
    /(?:youtube\.com\/(?:embed\/|watch\?v=|v\/|.*v=)|youtu\.be\/)([^&?]+)/;
  const match = url.match(regex);
  return match && match[1] ? `https://www.youtube.com/embed/${match[1]}` : "";
};

const VideoTutorials = () => {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#02B0F1] mb-12">
          🎓 Video Guides & Tutorials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
            >
              <div className="relative w-full aspect-w-16 aspect-h-9">
                <iframe
                  className="w-full h-56 md:h-64 lg:h-52 rounded-t-2xl"
                  src={getEmbedUrl(video.url)}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-5">
                <h3 className="text-lg md:text-xl font-semibold text-[#0E2A46]">
                  {video.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Learn step by step with our expert tutorials to enhance your
                  skills.
                </p>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-[#02B0F1] font-medium hover:underline"
                >
                  Watch on YouTube →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTutorials;
