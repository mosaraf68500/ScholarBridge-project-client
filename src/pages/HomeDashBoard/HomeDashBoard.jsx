import React from "react";
import useUserRole from "../../Hooks/UseUserRole";
import Loading from "../../LoadingPage/Loading";

import Forbidden from "../forbidden/Forbidden";

import DashBoardUser from "../DashBoardUser/DashBoardUser";
import AdminDeshboard from "./AdminDashboard/AdminDeshboard";

const HomeDashBoard = () => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading) {
    return <Loading></Loading>;
  }

  if (role === "user") {
    return <DashBoardUser></DashBoardUser>;
  } else if (role === "admin") {
    return<AdminDeshboard></AdminDeshboard>
  } else {
    return <Forbidden></Forbidden>;
  }
};

export default HomeDashBoard;
