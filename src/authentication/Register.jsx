import React, { useContext, useState } from "react";
import rigistetionLottie from "../assets/lottie/registerLottie.json";
import Lottie from "lottie-react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContex } from "../Contex/AuthContex";
import Swal from "sweetalert2";
import SocialLogin from "./SocialLogin";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { GraduationCap } from "lucide-react";
import useAxios from "../Hooks/useAxios";
import { updateProfile } from "firebase/auth";
import { motion } from "framer-motion";

const Register = () => {
  const { createUser } = useContext(AuthContex);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const axiosInstance = useAxios();

  const handeRegistetionForm = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photo = form.photo.value;

    // ✅ Password Validation
    const passwordRegex = {
      length: password.length >= 6,
      capital: /[A-Z]/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    if (!passwordRegex.length) {
      setPasswordError("Password must be at least 6 characters long.");
      return;
    }
    if (!passwordRegex.capital) {
      setPasswordError("Password must contain at least one capital letter.");
      return;
    }
    if (!passwordRegex.special) {
      setPasswordError("Password must contain at least one special character.");
      return;
    }

    setPasswordError(""); // clear error if valid

    try {
      const result = await createUser(email, password);

      if (result.user) {
        const userInfo = {
          email: email,
          role: "user",
          created_at: new Date().toISOString(),
          last_log_in: new Date().toISOString(),
        };

        await axiosInstance.post("/users", userInfo);

        const userProfile = {
          displayName: name,
          photoURL: photo,
        };

        await updateProfile(result.user, userProfile);

        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Registration successful!",
          showConfirmButton: false,
          timer: 1500,
        });

        form.reset();
        navigate(location?.state || "/");
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f4ff] via-[#f9fbff] to-[#eef5ff] flex items-center justify-center px-4 pt-8">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
        {/* Left Side (Lottie + Text) */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-3"
        >
          <h1 className="text-2xl lg:text-4xl font-bold text-gray-800 mb-4">
            Join Us Today!
          </h1>
          <p className="text-gray-600 text-sm lg:text-md max-w-md">
            Create your account and step into a world filled with endless
            possibilities. Let’s build your future together.
          </p>
          <div className="mt-6">
            <Lottie
              style={{ width: "100%", maxWidth: "420px" }}
              animationData={rigistetionLottie}
              loop
            />
          </div>
        </motion.div>

        {/* Right Side (Form) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="card bg-white shadow-2xl col-span-2 rounded-2xl p-6 lg:p-8"
        >
          <div className="text-center mb-6">
            <div className="flex justify-center items-center gap-2 mb-3">
              <GraduationCap className="h-8 w-8 text-[#22A3D1]" />
              <Link to="/" className="text-2xl font-bold text-gray-800">
                ScholarBridge
              </Link>
            </div>
            <h2 className="text-xl font-semibold text-gray-700">
              Create Your Account
            </h2>
          </div>

          <form onSubmit={handeRegistetionForm} className="space-y-2">
            <div>
              <label className="label font-semibold">Name</label>
              <input
                name="name"
                type="text"
                required
                className="input w-full border border-[#22A3D1] rounded-lg p-3 focus:ring-2 focus:ring-[#22A3D1] outline-none"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="label font-semibold">Email</label>
              <input
                name="email"
                type="email"
                required
                className="input w-full border border-[#22A3D1] rounded-lg p-3 focus:ring-2 focus:ring-[#22A3D1] outline-none"
                placeholder="Your Email"
              />
            </div>
            <div>
              <label className="label font-semibold">Photo URL</label>
              <input
                name="photo"
                type="text"
                className="input w-full border border-[#22A3D1] rounded-lg p-3 focus:ring-2 focus:ring-[#22A3D1] outline-none"
                placeholder="Photo URL"
              />
            </div>
            <div>
              <label className="label font-semibold">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#22A3D1] focus:ring-2 focus:ring-[#22A3D1] outline-none"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-3 right-3 text-gray-600"
                >
                  {showPassword ? (
                    <FaEyeSlash size={20} className="text-[#22A3D1]" />
                  ) : (
                    <FaEye size={20} className="text-[#22A3D1]" />
                  )}
                </button>
              </div>
              {passwordError && (
                <p className="text-red-500 text-sm mt-1">{passwordError}</p>
              )}
            </div>

            <button className="btn w-full mt-3 bg-[#22A3D1] hover:bg-[#1c8bb8] text-white border-none rounded-lg py-3 font-semibold text-lg transition-all duration-300">
              Register
            </button>
          </form>

          <div className="mt-4">
            <SocialLogin />
          </div>

          <p className="text-center  text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-[#22A3D1] font-medium underline">
              Login
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
