import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root/Root";
import Home from "../pages/HomePage/Home/Home";
import Register from "../authentication/Register";
import Login from "../authentication/Login";
import Header from "../pages/Header/Header";
import Error from "../Error(404)/Error";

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
