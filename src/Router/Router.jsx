import { createBrowserRouter } from "react-router";
import Root from "../Pages/Roots/Root";
import Home from "../Pages/Home/Home";
import Error from "../Components/Error/Error";
import AllApps from "../Pages/Apps/AllApps";
import Detalis from "../Pages/Detalis/Detalis";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children:[
        {
            path:"/",
            index: true,
            loader: () => fetch("Apps.json"),
            Component: Home,
        },
        {
            path:'/apps',
            loader: () => fetch("AllApps.json"),
            Component: AllApps,
        },
        {
            path:'/details',
            loader: () => fetch("AllApps.json"),
            Component: Detalis,
        }
    ]
  }
]);

