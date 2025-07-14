import React from "react";
import { NavLink } from "react-router";
import errorImage from "../assets/download.jpg";

const Error = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-100 to-white px-4 text-center">
      
       <h1 className="text-3xl font-extrabold text-red-600 mb-4 animate-bounce">
        🚫 Oops!
      </h1>
      
      <p className="text-base md:text-lg text-gray-700 mb-6 max-w-xl leading-relaxed">
        Sorry, we couldn’t find the page you were looking for.<br />
         Let’s get you back to safety!
      </p>
      
      <img
        className="w-[280px] md:w-[400px] rounded-2xl shadow-2xl mb-8 transform transition-transform duration-500 hover:scale-105"
        src={errorImage}
        alt="Error Illustration"
      />
      
      <NavLink to="/">
        <button className="bg-[#1EC28E] hover:bg-[#17a37a] active:scale-95 animate-pulse text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300">
          🔙 Back To Home
        </button>
      </NavLink>
    </div>
  );
};

export default Error;
