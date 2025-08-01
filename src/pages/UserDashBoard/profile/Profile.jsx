import { useContext } from "react";
import { AuthContex } from "../../../Contex/AuthContex";

const Profile = () => {
  const { user } = useContext(AuthContex);

  return (
    <div className="max-w-xl mx-auto mt-10 px-6 py-8 bg-white shadow-xl rounded-lg">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-center text-sky-700 mb-6 border-b pb-2">
        👤 My Profile
      </h1>

      {/* Profile Info */}
      <div className="flex flex-col items-center text-center">
        <img
          src={user?.photoURL || "https://i.ibb.co/Sn1Pt1j/default-user.png"}
          alt="User"
          className="w-28 h-28 rounded-full object-cover shadow-md border-2 border-sky-400"
        />
        <h2 className="text-xl font-bold mt-4 text-gray-800">
          {user?.displayName || "No Name"}
        </h2>
        <p className="text-gray-600">{user?.email || "No Email"}</p>

        {/* Role Badge */}
        {user?.role && user?.role !== "user" && (
          <span className="mt-3 inline-block bg-sky-100 text-sky-700 px-4 py-1 rounded-full text-sm font-medium">
            Role: {user.role}
          </span>
        )}
      </div>
    </div>
  );
};

export default Profile;
