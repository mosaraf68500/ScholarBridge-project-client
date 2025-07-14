import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root/Root";
import Home from "../pages/HomePage/Home/Home";
import Register from "../authentication/Register";
import Login from "../authentication/Login";
import Header from "../pages/Header/Header";
import Error from "../Error(404)/Error";
import UserDashBoard from "../pages/UserDashBoard/UserDashBoard";
import PrivateRoutes from "../Private/PrivateRoutes";
import AdminDashBoard from "../pages/AdminDashBoard/AdminDashBoard";
import AllScholarship from "../pages/AllScholarship/AllScholarship";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path:"allScholarship",
        Component:AllScholarship
      },
      {
        path:"userdeshboard",
        element:<PrivateRoutes><UserDashBoard></UserDashBoard></PrivateRoutes>

      },
      {
        path:"adminDashboard",
        element:<PrivateRoutes><AdminDashBoard></AdminDashBoard></PrivateRoutes>

      },
      {
        path: "header",
        Component: Header,
      },

      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
    ],

    
  },
  {
    path: "*",
    Component: Error,
  },
]);
