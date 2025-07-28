import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root/Root";
import Home from "../pages/HomePage/Home/Home";
import Register from "../authentication/Register";
import Login from "../authentication/Login";
import Header from "../pages/Header/Header";
import Error from "../Error(404)/Error";
import UserDashBoard from "../pages/UserDashBoard/UserDashBoard";
// import AdminDashBoard from "../pages/AdminDashBoard/AdminDashBoard";
import AllScholarship from "../pages/AllScholarship/AllScholarship";
import PrivateRoutes from "../Private/PrivateRoutes";
// import DashboardHome from "../pages/DashboardHome/DashboardHome";
import DashBoardHome from "../pages/DashBoard/DashBoardHome";

// import MyApplications from "../pages/UserDashBoard/profile/MyApplications/MyApplications";
// import MyReviews from "../pages/UserDashBoard/profile/MyApplications/ReviewModal/MyReviews/MyReviews";
import AdminLogin from "../pages/AdminDashBoard/AdminLogin";
import AdminDeshBoard from "../pages/AdminDashBoard/AdminDeshBoard";
import AdminProfile from "../pages/AdminDashBoard/AdminProfile";
import AddScholarship from "../pages/AdminDashBoard/AddScholarship";
import ManageScholarship from "../pages/AdminDashBoard/ManageScholarship";
import ManageAppliedApplication from "../pages/AdminDashBoard/ManageAppliedApplication";
import ManageUsers from "../pages/AdminDashBoard/ManageUsers";
import ManageReview from "../pages/AdminDashBoard/ManageReview";
import DetailsScholarship from "../pages/AllScholarship/DetailsScholarship";

import DashboardLayout from "../Layouts/DashboardLayout/DashboardLayout ";
import Profile from "../pages/UserDashBoard/profile/Profile";
import MyApplications from "../pages/UserDashBoard/profile/MyApplications/MyApplications";
import MyReviews from "../pages/UserDashBoard/profile/MyApplications/ReviewModal/MyReviews/MyReviews";
import MakeAdmin from "../pages/DashBoard/MakeAdmin/MakeAdmin";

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
           loader: () => fetch("http://localhost:5000/find-all-scholarship")

      },
      {
        path: "/details/:id",
        loader: ({ params }) =>
          fetch(
            `http://localhost:5000/scholarships/${params.id}`
          ),
          element:<PrivateRoutes><DetailsScholarship></DetailsScholarship></PrivateRoutes>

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
      {
        path: "admin-Login",
        Component: AdminLogin,
      },
    ],
  },

{
  path:"admin-dashboard",
  Component:AdminDeshBoard,
  children:[
    {
      path:"admin-profile",
      Component:AdminProfile
    },
    {
      path:"add-scholarship",
      Component:AddScholarship
    },
    {
      path:"Manage-Scholarship",
      Component:ManageScholarship
    },
    {
      path:"Manage-Applied-Application",
      Component:ManageAppliedApplication
    },
    {
      path:"Manage-Review",
      Component:ManageReview
    },
    {
      path:"Manage-Users",
      Component:ManageUsers
    },
  ]
},

  // ✅ Dashboard route with nested routes
  {
    path: "dashboard",
    element: (
      <PrivateRoutes>
        <DashBoardHome />
      </PrivateRoutes>
    ),
    children: [
      {
        path: "user",
        element: (
          <PrivateRoutes>
            <UserDashBoard />
          </PrivateRoutes>
        ),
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
    ],
  },

  {
    path: "*",
    Component: Error,
  },

 {
  path: "dashboardLayout",
  element: (
    <PrivateRoutes>
      <DashboardLayout />
    </PrivateRoutes>
  ),
  children: [
    {
      path: "profile",
      Component:Profile
    },
    {
      path: "application",
      element: <MyApplications />,
    },
    {
      path: "reviews",
      element: <MyReviews />,
    },
    {
      path:"makeAdmin",
      Component:MakeAdmin
    }
  ],
}

]);
