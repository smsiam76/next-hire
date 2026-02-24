import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import Home from "../pages/Home/Home";
import SignUp from "../pages/Authantication/SignUp";
import SignIn from "../pages/Authantication/SignIn";
import AddJobs from "../pages/JobSeeker/AddJobs";
import DashboardLayout from "../layout/DashboardLayout";
import JobSeekerDashobard from "../pages/Dashboard/JobSeekerDashobard";
import Profile from "../pages/Profile/Profile";
import ErrorPage from "../pages/Error/ErrorPage";
import JobDetails from "../pages/Jobs/JobDetails";
import PrivateRoute from "./PrivateRoute";
import JobApply from "../pages/Jobs/JobApply";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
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
            path: "/jobs/:id",
            element: <JobDetails></JobDetails>,
            loader: ({params}) => fetch(`http://localhost:5000/jobs/${params.id}`)
        },
        {
            path: "/profile",
            element: <Profile></Profile>
        },
        {
            path: "/job-apply/:id",
           element: <PrivateRoute><JobApply></JobApply></PrivateRoute>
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