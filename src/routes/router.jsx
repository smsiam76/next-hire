import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import Home from "../pages/Home/Home";
import SignUp from "../pages/Authantication/SignUp";
import SignIn from "../pages/Authantication/SignIn";
import AddJobs from "../pages/JobSeeker/AddJobs";
import DashboardLayout from "../layout/DashboardLayout";
import JobSeekerDashobard from "../pages/Dashboard/JobSeekerDashobard";
import Profile from "../pages/Profile/Profile";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
        {
            index: true,
            Component: Home
        },
        {
            path: "/sign-in",
            Component: SignIn,
        },
        {
            path: "/sign-up",
            Component: SignUp,
        },
        {
            path: "/add-jobs",
            element: <AddJobs></AddJobs>
        },
        {
            path: "/profile",
            element: <Profile></Profile>
        }
    ]
  },
//   {
//     path: "dashboard",
//     element: <DashboardLayout></DashboardLayout>,
//     children: [
//         {
//             path:"dashboard",
//             index: true,
//             element: <JobSeekerDashobard></JobSeekerDashobard>
//         },
//         {
//             path: "/add-jobs",
//             element: <AddJobs></AddJobs>

//         }
//     ]
//   }
]);

export default router;