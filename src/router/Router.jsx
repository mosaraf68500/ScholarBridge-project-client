import { createBrowserRouter } from "react-router";

// Layouts
import Root from "../Layouts/Root/Root";
import DashboardLayout from "../Layouts/DashboardLayout/DashboardLayout ";

// Pages - Public
import Home from "../pages/HomePage/Home/Home";
import Register from "../authentication/Register";
import Login from "../authentication/Login";
import Header from "../pages/Header/Header";
import Error from "../Error(404)/Error";
import AllScholarship from "../pages/AllScholarship/AllScholarship";
import DetailsScholarship from "../pages/AllScholarship/DetailsScholarship";
import AdminLogin from "../pages/AdminDashBoard/AdminLogin";
import Forbidden from "../pages/forbidden/Forbidden";

// Pages - Dashboard
import HomeDashBoard from "../pages/HomeDashBoard/HomeDashBoard";
import Profile from "../pages/UserDashBoard/profile/Profile";
import MyApplications from "../pages/UserDashBoard/profile/MyApplications/MyApplications";
import MyReviews from "../pages/UserDashBoard/profile/MyApplications/ReviewModal/MyReviews/MyReviews";
import AddScholarship from "../pages/AdminDashBoard/AddScholarship";
import ManageScholarship from "../pages/AdminDashBoard/ManageScholarship";
import ManageAppliedApplication from "../pages/AdminDashBoard/ManageAppliedApplication";
import ManageUsers from "../pages/AdminDashBoard/ManageUsers";
import ManageReview from "../pages/AdminDashBoard/ManageReview";
import MakeAdmin from "../pages/DashBoard/MakeAdmin/MakeAdmin";

// Route Protection
import PrivateRoutes from "../Private/PrivateRoutes";
import AdminRoute from "../Private/AdminRoute";
import RoleBasedRoute from "../pages/DashBoard/RoleBasedRoute";
import Payment from "../Payment/Payment";
import AllApplyedScholarship from "../pages/UserDashBoard/AllApplyedScholarship/AllApplyedScholarship";
import AboutUs from "../pages/AboutUs/AboutUs";
import Contact from "../pages/Contact/Contact";
import Blogs from "../pages/Blogs/Blogs";
// import RoleBasedRoute from "../Private/RoleBasedRoute"; // ✅ newly added

export const router = createBrowserRouter([
  // ========== PUBLIC ROUTES ==========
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
        loader: () =>
          fetch(
            "https://scholarship-budge-server.vercel.app/find-all-scholarship"
          ),
      },
      {
        path: "/details/:id",
        loader: ({ params }) =>
          fetch(
            `https://scholarship-budge-server.vercel.app/scholarships/${params.id}`
          ),
        element: (
          <PrivateRoutes>
            <DetailsScholarship />
          </PrivateRoutes>
        ),
      },
      {
        path: "header",
        Component: Header,
      },
      {
        path:"about",
        Component:AboutUs
      },
      {
        path:"blog",
        Component:Blogs
      },
       {
        path:"contact",
        Component:Contact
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
      {
        path: "forbidden",
        Component: Forbidden,
      },
      {
        path: "payment/:scholarshipId",
        element: (
          <PrivateRoutes>
            <Payment />
          </PrivateRoutes>
        ),
      },
    ],
  },

  // ========== ERROR PAGE ==========
  {
    path: "*",
    Component: Error,
  },

  // ========== DASHBOARD ROUTES (Protected) ==========
  {
    path: "dashboardLayout",
    element: (
      <PrivateRoutes>
        <DashboardLayout />
      </PrivateRoutes>
    ),
    children: [
      // === Common Dashboard Home ===
      {
        index: true,
        Component: HomeDashBoard,
      },
      {
        path: "profile",
        Component: Profile,
      },
      {
        path: "application",
        Component: MyApplications,
      },
      {
        path: "reviews",
        Component: MyReviews,
      },

      // === Common Route for Admin & Moderator ===
      {
        path: "add-scholarship",
        element: (
          <RoleBasedRoute allowedRoles={["admin", "moderator"]}>
            <AddScholarship />
          </RoleBasedRoute>
        ),
      },
      {
        path: "Manage-Scholarship",
        element: (
          <RoleBasedRoute allowedRoles={["admin", "moderator"]}>
            <ManageScholarship />
          </RoleBasedRoute>
        ),
      },

      {
        path: "Manage-Applied-scholarship",
        loader: () =>
          fetch(
            "https://scholarship-budge-server.vercel.app/applied-scholarships"
          ).then((res) => res.json()),
        element: <AllApplyedScholarship></AllApplyedScholarship>
      },

      // === Admin-Only Routes ===
      {
        path: "Manage-Applied-Application",
        loader: () =>
          fetch(
            "https://scholarship-budge-server.vercel.app/applied-scholarships"
          ).then((res) => res.json()),
        element: (
          <AdminRoute>
            <ManageAppliedApplication />
          </AdminRoute>
        ),
      },

      {
        path: "Manage-Users",
        element: (
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        ),
      },
      {
        path: "Manage-Review",
        element: (
          <AdminRoute>
            <ManageReview />
          </AdminRoute>
        ),
      },
      {
        path: "makeAdmin",
        element: (
          <AdminRoute>
            <MakeAdmin />
          </AdminRoute>
        ),
      },
    ],
  },
]);
