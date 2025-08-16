import { useState } from "react";
import { Calendar, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router";

const blogData = [
  {
    id: 1,
    image: "https://i.ibb.co.com/Cs9GS9CW/blog-1-1.webp",
    date: "05 January 2023",
    comments: 3,
    title: "How Group Study Improves Academic Success",
  },
  {
    id: 2,
    image: "https://i.ibb.co.com/vCytp49G/blog-1-2.webp",
    date: "12 February 2023",
    comments: 5,
    title: "Top 10 Tips for Effective Classroom Learning",
  },
  {
    id: 3,
    image: "https://i.ibb.co.com/7xKTR9ch/blog-1-3.webp",
    date: "28 February 2023",
    comments: 2,
    title: "Why Graduation Day is More Than Just a Ceremony",
  },
  {
    id: 4,
    image: "https://i.ibb.co.com/pvqd2890/choose-2-2.webp",
    date: "10 March 2023",
    comments: 6,
    title: "The Importance of Reading Beyond Textbooks",
  },
  {
    id: 5,
    image: "https://i.ibb.co.com/pvdH0t0k/course-1-2.webp",
    date: "22 March 2023",
    comments: 4,
    title: "How Teachers Inspire Students Every Day",
  },
  {
    id: 6,
    image: "https://i.ibb.co.com/ns9VV8xB/blog-sidebar-1.webp",
    date: "02 April 2023",
    comments: 7,
    title: "Best Strategies for Preparing Before Exams",
  },
  {
    id: 7,
    image: "https://i.ibb.co.com/ns9VV8xB/blog-sidebar-1.webp",
    date: "15 April 2023",
    comments: 3,
    title: "Modern School Buildings That Inspire Learning",
  },
  {
    id: 8,
    image: "https://i.ibb.co.com/pvdH0t0k/course-1-2.webp",
    date: "01 May 2023",
    comments: 5,
    title: "The Role of Technology in Modern Classrooms",
  },
  {
    id: 9,
    image: "https://i.ibb.co.com/pvqd2890/choose-2-2.webp",
    date: "18 May 2023",
    comments: 6,
    title: "Why Teamwork is the Key to Student Growth",
  },
  {
    id: 10,
    image: "https://i.ibb.co.com/BVpJdYCv/course-1-1.webp",
    date: "30 May 2023",
    comments: 4,
    title: "Exploring the Hidden Treasures of School Libraries",
  },
  {
    id: 11,
    image: "https://i.ibb.co.com/pvqd2890/choose-2-2.webp",
    date: "09 June 2023",
    comments: 5,
    title: "How Sports Shape Discipline and Leadership",
  },
  {
    id: 12,
    image: "https://i.ibb.co.com/7xKTR9ch/blog-1-3.webp",
    date: "20 June 2023",
    comments: 2,
    title: "The Fun Side of Learning Science in the Lab",
  },
  {
    id: 13,
    image: "https://i.ibb.co.com/N2pdJQf9/team-1-6.webp",
    date: "04 July 2023",
    comments: 6,
    title: "Online Learning: Benefits and Challenges",
  },
  {
    id: 14,
    image: "https://i.ibb.co.com/pvdH0t0k/course-1-2.webp",
    date: "16 July 2023",
    comments: 3,
    title: "Why Music Education Matters for Every Student",
  },
  {
    id: 15,
    image: "https://i.ibb.co.com/N2pdJQf9/team-1-6.webp",
    date: "29 July 2023",
    comments: 4,
    title: "How Art Classes Spark Creativity in Young Minds",
  },
  {
    id: 16,
    image: "https://i.ibb.co.com/7xKTR9ch/blog-1-3.webp",
    date: "11 August 2023",
    comments: 7,
    title: "Fun Ways to Learn Mathematics Without Stress",
  },
  {
    id: 17,
    image: "https://i.ibb.co.com/N2pdJQf9/team-1-6.webp",
    date: "23 August 2023",
    comments: 5,
    title: "The Joy of Learning Together in Primary School",
  },
  {
    id: 18,
    image: "https://i.ibb.co.com/BVpJdYCv/course-1-1.webp",
    date: "05 September 2023",
    comments: 2,
    title: "Why History Lessons Build a Strong Foundation",
  },
  {
    id: 19,
    image: "https://i.ibb.co.com/BVpJdYCv/course-1-1.webp",
    date: "19 September 2023",
    comments: 6,
    title: "Coding Classes: Preparing Students for the Future",
  },
  {
    id: 20,
    image: "https://i.ibb.co.com/7xKTR9ch/blog-1-3.webp",
    date: "30 September 2023",
    comments: 8,
    title: "Celebrating Achievements Together as a School Family",
  },
];

const Blogs = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  // pagination logic
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogData.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogData.length / blogsPerPage);

  return (
    <div>
      <section>
        {/* Hero Section */}
        <section
          className="relative bg-cover bg-center bg-no-repeat h-[60vh] flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative text-center text-white z-10 px-6">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-wide mb-4">
              Blogs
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
               Blog
              </Link>
            </div>
          </div>
        </section>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Section Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Latest Blogs
        </motion.h2>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {currentBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              {/* Blog Image */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-65 object-cover transform hover:scale-110 transition duration-500"
                />
              </div>

              {/* Blog Content */}
              <div className="p-5">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-[#22A3D1]" /> {blog.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4 text-[#22A3D1]" />{" "}
                    {blog.comments} Comments
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-4 line-clamp-2">
                  {blog.title}
                </h3>

                <button className="bg-[#22A3D1] text-white px-4 py-2 rounded-lg hover:bg-[#1b8bb8] transition font-medium">
                  Read More →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center mt-12 gap-2">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                currentPage === index + 1
                  ? "bg-[#22A3D1] text-white shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </section>

      <section>
        {/* Newsletter Section */}
        <div className="bg-[#0AB99D] grid grid-cols-1 md:grid-cols-2 justify-center items-center py-12 text-center text-white">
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
        </div>
      </section>
    </div>
  );
};

export default Blogs;
