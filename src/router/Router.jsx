import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root/Root";
import Home from "../pages/HomePage/Home/Home";
import Register from "../authentication/Register";
import Login from "../authentication/Login";
import Header from "../pages/Header/Header";
import Error from "../Error(404)/Error";
import UserDashBoard from "../pages/UserDashBoard/UserDashBoard";
import AdminDashBoard from "../pages/AdminDashBoard/AdminDashBoard";
import AllScholarship from "../pages/AllScholarship/AllScholarship";
import PrivateRoutes from "../Private/PrivateRoutes";
// import DashboardHome from "../pages/DashboardHome/DashboardHome";
import DashBoardHome from "../pages/DashBoard/DashBoardHome";
import Profile from "../pages/UserDashBoard/profile/Profile";
import MyApplications from "../pages/UserDashBoard/profile/MyApplications/MyApplications";
import MyReviews from "../pages/UserDashBoard/profile/MyApplications/ReviewModal/MyReviews/MyReviews";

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
        path: "allScholarship",
        Component: AllScholarship,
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

  // ✅ Dashboard route with nested routes
 {
  path: "dashboard",
  element: <PrivateRoutes><DashBoardHome /></PrivateRoutes>,
  children: [
    {
      path: "user",
      element: <PrivateRoutes><UserDashBoard /></PrivateRoutes>,
      children: [
        {
          path: "profile",
          element: <Profile />,
        },
        {
          path: "applications",
          element: <MyApplications />,
        },
        {
          path: "reviews",
          element: <MyReviews />,
        },
      ],
    },
    {
      path: "admin",
      element: <AdminDashBoard />,
    },
  ],
},


  {
    path: "*",
    Component: Error,
  },
]);
