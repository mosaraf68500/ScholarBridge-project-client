import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-green-50 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* 📷 Left Side Image */}
        <div className="w-full lg:w-1/2">
          <img
            src="https://i.ibb.co/jvNRW7z9/1739530679415.png"
            alt="Newsletter Illustration"
            className="w-full h-auto rounded-md"
          />
        </div>

        {/* 📧 Right Side Newsletter */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            📬 Subscribe to Our Newsletter
          </h2>
          <p className="text-gray-600 mb-6">
            Get the latest scholarship updates, tips, and deadlines directly to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center lg:items-start gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 w-full sm:w-[300px] rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#22A3D1]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-[#22A3D1] hover:bg-[#056e95] cursor-pointer text-white px-6 py-3 rounded"
            >
              Subscribe
            </button>
          </form>

          {submitted && (
            <p className="text-green-700 mt-4 font-medium">
              ✅ Thank you for subscribing! Stay tuned!
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
