import { useContext } from "react";
import { AuthContex } from "../../../Contex/AuthContex";


const Profile = () => {
  const { user } = useContext(AuthContex); // ensure AuthProvider is set up

  return (
    <div className="max-w-md mx-auto text-center p-6 bg-gray-100 rounded shadow">
      <img src={user.photoURL} alt="User" className="w-24 h-24 rounded-full mx-auto" />
      <h2 className="text-xl font-bold mt-4">{user.displayName}</h2>
      <p className="text-gray-700">{user.email}</p>
      {user.role && user.role !== "user" && (
        <p className="text-sm text-blue-600 mt-2">Role: {user.role}</p>
      )}
    </div>
  );
};

export default Profile;
