import React, { useContext, useState } from "react";
import Swal from "sweetalert2";
import Lottie from "lottie-react";
import loginLottie from "../assets/lottie/loginLottie.json";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "./SocialLogin";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContex } from "../Contex/AuthContex";
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const Login = () => {
  const { SingInUser } = useContext(AuthContex);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handeLoginForm = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    SingInUser(email, password)
      .then((result) => {
        navigate(location?.state || "/");
        if (result.user) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Login successful!",
            showConfirmButton: false,
            timer: 1500,
          });
          form.reset();
        }
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
        });
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0fbff] to-[#dff4fb] flex items-center justify-center px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
        {/* Left Section with Text + Animation */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-3 text-center lg:text-left space-y-6"
        >
          <h1 className="text-2xl lg:text-4xl font-extrabold text-gray-800 leading-snug">
            Welcome Back to <br />
            <span className="text-[#22A3D1]">ScholarBridge</span>
          </h1>
          <p className="text-gray-600 text-base lg:text-lg">
            Sign in to continue your journey and unlock a world of opportunities.
          </p>
          <div className="mx-auto lg:mx-0 max-w-sm">
            <Lottie animationData={loginLottie} loop={true} />
          </div>
        </motion.div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="card bg-white shadow-xl rounded-2xl col-span-2 border border-[#b8eaf8]"
        >
          <div className="card-body p-8">
            {/* Logo */}
            <div className="flex flex-col items-center mb-6">
              <GraduationCap size={40} className="text-[#22A3D1]" />
              <Link
                to="/"
                className="mt-2 text-2xl font-bold text-gray-800 tracking-wide"
              >
                ScholarBridge
              </Link>
              <h2 className="text-lg font-semibold text-gray-600 mt-2">
                Sign In to Your Account
              </h2>
            </div>

            {/* Form */}
            <form onSubmit={handeLoginForm} className="space-y-2">
              {/* Email */}
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  className="input w-full border border-[#22A3D1] focus:ring-2 focus:ring-[#22A3D1] rounded-lg p-3 outline-none"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#22A3D1] focus:ring-2 focus:ring-[#22A3D1] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-3 right-3 text-gray-500 hover:text-[#22A3D1]"
                  >
                    {showPassword ? (
                      <FaEyeSlash size={20} />
                    ) : (
                      <FaEye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot password */}
              <div className="text-right">
                <a
                  href="#"
                  className="text-sm font-medium text-[#22A3D1] hover:underline"
                >
                  Forgot password?
                </a>
              </div>

              {/* Login Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn w-full bg-[#22A3D1] hover:bg-[#0aaae4] text-white font-semibold py-3 rounded-lg shadow-md transition duration-300"
              >
                Login
              </motion.button>
            </form>

            
            {/* Social Login */}
            <SocialLogin />

            {/* Register Link */}
            <p className="text-center  text-sm text-gray-600">
              Don’t have an account?{" "}
              <Link
                className="text-[#22A3D1] font-medium hover:underline"
                to="/register"
              >
                Register
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
