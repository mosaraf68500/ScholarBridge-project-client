// src/Private/RoleBasedRoute.jsx
import React from "react";
import useUserRole from "../../Hooks/UseUserRole";
import Loading from "../../LoadingPage/Loading";
import Forbidden from "../forbidden/Forbidden";


const RoleBasedRoute = ({ allowedRoles, children }) => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading) return <Loading />;
  return allowedRoles.includes(role) ? children : <Forbidden />;
};

export default RoleBasedRoute;
