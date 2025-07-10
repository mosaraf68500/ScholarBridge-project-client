import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root/Root";
import Home from "../pages/HomePage/Home/Home";

export const router=createBrowserRouter([
{
    path:"/",
    Component:Root,
    children:[
        {
            index:true, Component:Home
        }
    ]
}
])