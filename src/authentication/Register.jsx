import React, { useContext, useState } from "react";
import rigistetionLottie from "../assets/lottie/registerLottie.json";
import Lottie from "lottie-react";
import { GiOpenBook } from "react-icons/gi";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContex } from "../Contex/AuthContex";
import Swal from "sweetalert2";
import SocialLogin from "./SocialLogin";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { GraduationCap } from "lucide-react";
import useAxios from "../Hooks/useAxios";
import { updateProfile } from "firebase/auth";
const Register = () => {
  const { createUser } = useContext(AuthContex);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
    const location=useLocation();
    const axiosInstance = useAxios();


const handeRegistetionForm = async (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value;
  const email = form.email.value;
  const password = form.password.value;
  const photo = form.photo.value;

  try {
    const result = await createUser(email, password);

    if (result.user) {
      // update user info in database
      const userInfo = {
        email: email,
        role: "user",
        created_at: new Date().toISOString(),
        last_log_in: new Date().toISOString(),
      };

      const userRes = await axiosInstance.post("/users", userInfo);
      console.log("User inserted in DB:", userRes.data);

      // update user profile in firebase
      const userProfile = {
        displayName: name,
        photoURL: photo,
      };

      await updateProfile(result.user, userProfile); // ঠিক করা হয়েছে এখানে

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
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4 pt-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-5 gap-8 justify-center">
        {/* Lottie Animation */}
        <div className="lg:col-span-3 ">
          <div className="z-10 text-gray-800 ">
            <h1 className="text-2xl lg:text-4xl font-bold mb-2">
              Join Us Today!
            </h1>
            <p className="text-sm lg:text-base">
              Create your account and step into a world filled with endless
              possibilities.
            </p>
          </div>
          <div className="z-0 mt-10">
            <Lottie
              style={{ width: "100%", maxWidth: "400px" }}
              animationData={rigistetionLottie}
              loop={true}
            />
          </div>
        </div>

        {/* Register Form */}
        <div className="card bg-base-100 w-full shadow-2xl col-span-2">
          <div className="card-body">
            <div className="text-start mb-4">
              <div className="flex justify-center items-center gap-2 mb-2">
              <GraduationCap  size={18} lg:size={28} className="h-8 w-8 text-primary" />
                <Link to="/" className="text-xl text-gray-700 font-bold">
                  ScholarBridge
                </Link>
              </div>
              <h1 className="text-xl font-bold text-center">Sign Up</h1>
            </div>

            <form onSubmit={handeRegistetionForm}>
              <fieldset className="space-y-3">
                <div>
                  <label className="label font-semibold">Name</label>
                  <input
                    name="name"
                    type="text"
                    className="input w-full border border-[#935EEF] rounded-lg p-3"
                    placeholder="Name"
                  />
                </div>
                <div>
                  <label className="label font-semibold">Email</label>
                  <input
                    name="email"
                    type="email"
                    className="input w-full border border-[#935EEF] rounded-lg p-3"
                    placeholder="Email"
                  />
                </div>
                {/* <div>
                  <label className="label font-semibold">Password</label>
                  <input
                    name="password"
                    type="password"
                    className="input w-full border border-[#935EEF] rounded-lg p-3"
                    placeholder="Password"
                  />
                </div> */}
                <div>
                  <label className="label font-semibold">Photo URL</label>
                  <input
                    name="photo"
                    type="text"
                    className="input w-full border border-[#935EEF] rounded-lg p-3"
                    placeholder="Photo URL"
                  />
                </div>
                <div className="space-y-1 text-sm">
                  <label htmlFor="password" className="block">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      id="password"
                      placeholder="Enter your password"
                      required
                      className="w-full px-4 py-3 rounded-md bg-white border border-[#935EEF]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-3 right-3 text-gray-600"
                    >
                      {showPassword ? (
                        <FaEyeSlash size={20} className="text-[#935EEF]" />
                      ) : (
                        <FaEye size={20} className="text-[#935EEF]" />
                      )}
                    </button>
                  </div>
                </div>
                <button className="btn w-full mt-2 bg-[#935EEF] hover:bg-[#9476c7] text-white border-none rounded-lg">
                  Register
                </button>
              </fieldset>
              
            </form>
            <SocialLogin></SocialLogin>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;