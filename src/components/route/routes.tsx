import { createBrowserRouter } from "react-router-dom";

import Layout from "../layout";
import Home from "../home";
import Login from "../login";
import SignUP from "../signup";
import Posts from "../create_post";
import MyPhotos from "../my_posts";

export const router = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children: [
            {
                index: true, 
                path:"/home", 
                element: <Home/>,
            },
            {
                path: "/create_posts",
                element: <Posts/>,
            },
            {
                path: "my_posts",
                element: <MyPhotos/>
            },
           
            {
                path: "notifications",
                element: <div>Notifications Page</div>,
            },
            {
                path: "messages",
                element: <div>Messages Page</div>,
            },
            {
                path: "settings",
                element: <div>Settings Page</div>,
            },
            {
                path: "logout",
                element: <div>Settings Page</div>,
            },
        ]
    },
    {
        path:"signUp",
        element:<SignUP/>
    },

    {
        path:"login",
        element:<Login/>
    }
    
])