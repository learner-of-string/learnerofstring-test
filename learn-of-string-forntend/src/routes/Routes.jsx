import { createBrowserRouter } from "react-router-dom";
import SignIn from "../pages/auth/SignIn";
import SignUp from "../pages/auth/SignUp";
import Home from "../pages/Home/Home";
import CourseDetails from "../pages/CourseDetails/CourseDetails";
import CreateClass from "../pages/CreateClass/CreateClass";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/signin",
        element: <SignIn />,
    },
    {
        path: "/signup",
        element: <SignUp />,
    },
    {
        path: "/courses/:id",
        element: <CourseDetails />,
    },
    {
        path: "/courses/create",
        element: <CreateClass />,
    },
]);

export default router;
