import React from "react";
import useUserRole from "../../Hooks/UseUserRole";
import Loading from "../../LoadingPage/Loading";

import Forbidden from "../forbidden/Forbidden";

import DashBoardUser from "../DashBoardUser/DashBoardUser";
import AdminDeshboard from "./AdminDashboard/AdminDeshboard";
import ModeratorDashboard from "../../ModeratorDashboard/ModeratorDashboard";


const HomeDashBoard = () => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading) {
    return <Loading />;
  }

  if (role === "user") {
    return <DashBoardUser />;
  } else if (role === "admin") {
    return <AdminDeshboard />;
  } else if (role === "moderator") {
    return <ModeratorDashboard />; 
  } else {
    return <Forbidden />;
  }
};

export default HomeDashBoard;
