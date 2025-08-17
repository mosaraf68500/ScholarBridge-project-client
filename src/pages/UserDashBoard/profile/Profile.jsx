import { useContext } from "react";
import { AuthContex } from "../../../Contex/AuthContex";
import { motion } from "framer-motion";

const Profile = () => {
  const { user } = useContext(AuthContex);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-xl mx-auto mt-10 px-6 py-8 bg-white shadow-xl rounded-2xl"
    >
      {/* Title */}
      <motion.h1
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-2xl font-semibold text-center text-sky-700 mb-6 border-b pb-2"
      >
        👤 My Profile
      </motion.h1>

      {/* Profile Info */}
      <div className="flex flex-col items-center text-center">
        <motion.img
          whileHover={{ scale: 1.1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 200 }}
          src={user?.photoURL || "https://i.ibb.co/Sn1Pt1j/default-user.png"}
          alt="User"
          className="w-28 h-28 rounded-full object-cover shadow-md border-2 border-sky-400"
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xl font-bold mt-4 text-gray-800"
        >
          {user?.displayName || "No Name"}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-gray-600"
        >
          {user?.email || "No Email"}
        </motion.p>

        {/* Phone */}
        {user?.phone && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-gray-600 mt-1"
          >
            📞 {user.phone}
          </motion.p>
        )}

        {/* Address */}
        {user?.address && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-gray-600 mt-1"
          >
            🏠 {user.address}
          </motion.p>
        )}

        {/* Role Badge */}
        {user?.role && user?.role !== "user" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="mt-3 inline-block bg-sky-100 text-sky-700 px-4 py-1 rounded-full text-sm font-medium shadow-sm"
          >
            🎖 Role: {user.role}
          </motion.span>
        )}
      </div>

      {/* Extra Info Section */}
      <div className="mt-6 border-t pt-4 text-left">
        {user?.additionalInfo && (
          <div className="text-gray-700">
            <h3 className="font-semibold text-sky-700 mb-2">Additional Info:</h3>
            <p>{user.additionalInfo}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Profile;
