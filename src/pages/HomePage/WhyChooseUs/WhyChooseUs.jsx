import { FaBook, FaClock, FaChalkboardTeacher } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <section className="bg-gray-100 py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div className="">
          {/* <div className="absolute -top-4 -left-4 w-full h-full border-4 border-sky-500 rounded-lg"></div> */}
          <img
            src="https://i.ibb.co.com/pvqd2890/choose-2-2.webp"
            alt="Students"
            className=" z-10 rounded-lg"
          />
        </div>

        {/* Right Content */}
        <div>
          <span className="text-sky-500 font-semibold uppercase tracking-wide">
            Why Choose Us
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-6">
            Creating A Community Of Life Long Learners.
          </h2>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-start bg-white shadow-md p-4 rounded-lg">
              <FaBook className="text-sky-500 text-2xl mr-4" />
              <div>
                <h3 className="font-semibold text-lg">Affordable Courses</h3>
                <p className="text-gray-600 text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore.
                </p>
              </div>
            </div>

            <div className="flex items-start bg-white shadow-md p-4 rounded-lg">
              <FaClock className="text-sky-500 text-2xl mr-4" />
              <div>
                <h3 className="font-semibold text-lg">Efficient & Flexible</h3>
                <p className="text-gray-600 text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore.
                </p>
              </div>
            </div>

            <div className="flex items-start bg-white shadow-md p-4 rounded-lg">
              <FaChalkboardTeacher className="text-sky-500 text-2xl mr-4" />
              <div>
                <h3 className="font-semibold text-lg">Skilled Teachers</h3>
                <p className="text-gray-600 text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
