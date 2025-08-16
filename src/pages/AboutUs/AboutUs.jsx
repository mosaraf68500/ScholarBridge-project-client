import {
  BookOpen,
  GraduationCap,
  Monitor,
  Presentation,
  Quote,
  ThumbsUp,
  Users,
} from "lucide-react";
import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const AboutUs = () => {
  const courses = [
    {
      id: 1,
      title: "IT Statistic Data Science And Business Analytics",
      lessons: 8,
      hours: "30h 30m",
      students: "20+",
      oldPrice: "$120",
      newPrice: "$60",
      image: "https://i.ibb.co.com/BVpJdYCv/course-1-1.webp",
      author: "Angela in Development",
    },
    {
      id: 2,
      title: "Adobe Illustrator For Graphic Design",
      lessons: 12,
      hours: "25h 20m",
      students: "25+",
      oldPrice: "$130",
      newPrice: "$70",
      image: "https://i.ibb.co.com/pvdH0t0k/course-1-2.webp",
      author: "David in Development",
    },
    {
      id: 3,
      title: "IT Statistic Data Science And Business Analytics",
      lessons: 8,
      hours: "35h 30m",
      students: "30+",
      oldPrice: "$160",
      newPrice: "$80",
      image: "https://i.ibb.co.com/tPPcyBLQ/course-1-3.webp",
      author: "Angela in Development",
    },
  ];

  const instructors = [
    {
      id: 1,
      name: "MELVIN WARNER",
      role: "Teacher",
      img: "https://i.ibb.co.com/hxFQ29Z0/team-1-5.webp",
    },
    {
      id: 2,
      name: "NANCY DICKENS",
      role: "Teacher",
      img: "https://i.ibb.co.com/N2pdJQf9/team-1-6.webp",
    },
    {
      id: 3,
      name: "HARRIET GRAHAM",
      role: "Teacher",
      img: "https://i.ibb.co.com/S4vPsRvs/team-1-7.webp",
    },
    {
      id: 4,
      name: "ERNEST DUSTIN",
      role: "Teacher",
      img: "https://i.ibb.co.com/TDLBDmwW/team-1-8.webp",
    },
  ];

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat h-[60vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center text-white z-10 px-6"
        >
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-wide mb-4">
            ABOUT US
          </h1>
          <div className="flex justify-center items-center space-x-2 text-lg">
            <Link
              to="/"
              className="hover:underline hover:text-[#0AB99D] transition"
            >
              Home
            </Link>
            <span>||</span>
            <Link to="" className="text-[#0AB99D] font-semibold">
              About Us
            </Link>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Images */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-6"
        >
          <div className="flex flex-col gap-6">
            <img
              src="https://images.pexels.com/photos/4143791/pexels-photo-4143791.jpeg"
              alt="student1"
              className="rounded-full w-40 h-40 object-cover shadow-xl border-4 border-[#0AB99D]"
            />
            <img
              src="https://i.ibb.co.com/JWCPXdTF/thumb-4-1.png"
              alt="student2"
              className="rounded-full w-40 h-40 object-cover shadow-xl border-4 border-[#0AB99D]"
            />
          </div>
          <img
            src="https://i.ibb.co.com/399MfvNb/thumb-4-2.webp"
            alt="student3"
            className="rounded-[50%] w-56 h-72 object-cover shadow-2xl border-4 border-[#0AB99D]"
          />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-medium text-[#0AB99D] uppercase tracking-wider mb-2">
            ABOUT US
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug mb-4">
            We Ensure The Best Course For Your{" "}
            <span className="text-[#0AB99D]">Learning</span>
          </h2>
          <p className="text-gray-600 mb-6">
            We provide high-quality courses designed by expert instructors to
            ensure you gain practical skills and knowledge for career growth.
          </p>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="bg-[#0AB99D] text-white p-3 rounded-lg shadow-md"
              >
                <Monitor size={20} />
              </motion.div>
              <div>
                <h4 className="text-lg font-semibold">Sharing A Screen</h4>
                <p className="text-gray-600 text-sm">
                  Easily collaborate with instructors and classmates using live
                  screen sharing.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <motion.div
                whileHover={{ scale: 1.2, rotate: -10 }}
                className="bg-[#0AB99D] text-white p-3 rounded-lg shadow-md"
              >
                <Presentation size={20} />
              </motion.div>
              <div>
                <h4 className="text-lg font-semibold">Presenter Control</h4>
                <p className="text-gray-600 text-sm">
                  Take control of presentations and demonstrate your ideas
                  clearly to the audience.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="bg-[#0AB99D] hover:bg-[#08a18b] text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition"
            >
              Admission Open →
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 px-6">
          {[
            { icon: Users, value: "3k+", label: "Trained Students" },
            { icon: BookOpen, value: "15k+", label: "Classes Completed" },
            { icon: ThumbsUp, value: "97%", label: "Satisfaction Rate" },
            { icon: GraduationCap, value: "102k+", label: "Student Community" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.1 }}
              className="bg-[#0AB99D] text-white rounded-lg p-6 flex flex-col items-center shadow-lg"
            >
              <stat.icon size={32} />
              <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
              <p className="text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center px-6"
        >
          <p className="uppercase text-[#0AB99D] text-sm font-semibold mb-2">
            Testimonial
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Creating A Community Of Life Long{" "}
            <span className="text-[#0AB99D] underline decoration-4 decoration-[#0AB99D]/40">
              Learners
            </span>
          </h2>

          <div className="relative bg-gray-900 text-white rounded-lg p-10 mt-10 shadow-2xl">
            <Quote
              size={40}
              className="absolute top-6 right-6 text-[#0AB99D] bg-white rounded p-1"
            />
            <div className="flex flex-col items-center md:flex-row md:items-start gap-6">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="testimonial"
                className="w-16 h-16 rounded-full object-cover border-2 border-[#0AB99D]"
              />
              <div className="text-left">
                <h4 className="text-lg font-semibold">Courtney Henry</h4>
                <p className="text-[#0AB99D] text-sm mb-3">STUDENT</p>
                <p className="text-gray-300">
                  "Creating a community of lifelong learners means building a
                  space where curiosity, growth, and knowledge-sharing thrive.
                  Members support each other, explore new skills, and embrace
                  challenges together. Through collaboration and mentorship,
                  everyone stays motivated to learn continuously, fostering
                  creativity, resilience, and personal development throughout
                  life."
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Courses Section */}
      <section className="w-full">
        <div className="py-12 text-center bg-gray-100">
          <h2 className="text-3xl font-bold mb-10 text-gray-900">
            Histudy Courses <span className="text-[#0AB99D]">Students</span> Can
            Join With Us
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {courses.map((course) => (
              <motion.div
                key={course.id}
                whileHover={{ scale: 1.05 }}
                className="bg-white text-gray-800 shadow-lg rounded-xl w-80 overflow-hidden hover:shadow-2xl transition duration-300"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">
                    {course.lessons} Lessons | {course.hours} |{" "}
                    {course.students} Students
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    By {course.author}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-[#0AB99D] font-bold">
                      {course.newPrice}
                    </span>
                    <span className="line-through text-gray-400">
                      {course.oldPrice}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="mt-10 bg-[#0AB99D] text-white px-6 py-2 rounded-lg hover:bg-[#08a18b] transition"
          >
            Load More Courses →
          </motion.button>
        </div>

        {/* Instructors Section */}
        <div className="bg-[#0BB99E] mb-10 py-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-10">
            Meet Our Expert Instructors
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {instructors.map((inst) => (
              <motion.div
                key={inst.id}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white text-gray-900 rounded-xl shadow-lg w-56 overflow-hidden"
              >
                <img
                  src={inst.img}
                  alt={inst.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center bg-[#0E2A46] text-white">
                  <h3 className="font-semibold">{inst.name}</h3>
                  <p className="text-gray-400 text-sm">{inst.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="bg-[#0AB99D] grid grid-cols-1 md:grid-cols-2 justify-center items-center py-12 text-center text-white"
        >
          <div>
            <h2 className="text-2xl md:text-4xl font-semibold mb-3">
              Join Our Newsletter
            </h2>
            <p className="mb-6 text-white/80">
              Subscribe to our newsletter to get the latest updates & news.
            </p>
          </div>
          <div className="flex justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-4 bg-white rounded-l-lg w-72 text-gray-900 focus:outline-none"
            />
            <button className="text-white bg-black px-6 py-2 rounded-r-lg hover:bg-gray-800 transition">
              Subscribe Now
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutUs;
