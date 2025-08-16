import React, { useState } from "react";
import { Book, GraduationCap, PlayCircle } from "lucide-react";
// import { PlayCircle } from "lucide-react";
const Experience = () => {
    const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div>
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Images */}
        <div className="flex gap-4">
          <img
            src="https://i.ibb.co.com/fGZMQ0xX/thumb-2-1.webp"
            alt="school"
            className="w-1/2 mt-20 rounded-xl shadow-lg object-cover"
          />
          <img
            src="https://i.ibb.co.com/fGSp9tNQ/thumb-2-2.webp"
            alt="graduation"
            className="w-1/2 mb-20 rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          <span className="bg-blue-100 text-[#22A3D1] text-sm font-semibold px-3 py-1 rounded-full">
            OUR ABOUT US
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            We Are High School Since <br /> 10 Years Experience
          </h2>
          <p className="text-gray-600 mt-4">
           We are a high school with 10 years of experience in providing quality education. Our dedicated teachers and supportive environment help students grow academically, socially, and personally for a bright future.
          </p>
          <p className="font-medium text-[#22A3D1] mt-3">
            Standard dummy text ever since the unknown scrambled make a type
            specimen book.
          </p>

          {/* Features */}
          <div className="mt-5 space-y-3">
            <p className="flex items-center gap-2 text-gray-700">
              <Book className="text-[#22A3D1]"></Book> Flexible Classes
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <GraduationCap className="text-[#22A3D1]"></GraduationCap> Learn From Anywhere
            </p>
          </div>

          {/* Button + Video */}
          <div className="mt-6 flex items-center gap-5">
            <button className="bg-[#22A3D1] text-white px-5 py-2 rounded-lg shadow hover:bg-[#07769e] transition">
              More About Us →
            </button>

           <div className="relative w-50 h-50 cursor-pointer">
      {isPlaying ? (
        <iframe
          className="w-full h-full rounded-lg"
          src="https://www.youtube.com/embed/FdrNFEbcsRs?autoplay=1"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      ) : (
        <>
          <img
            src="https://i.ibb.co.com/mVLL1xKc/slider-2-sm.webp"
            alt="campus video"
            className="w-full h-full rounded-lg object-cover"
            onClick={() => setIsPlaying(true)}
          />
          <PlayCircle
            className="absolute inset-0 m-auto text-white w-10 h-10"
            onClick={() => setIsPlaying(true)}
          />
        </>
      )}
    </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;
