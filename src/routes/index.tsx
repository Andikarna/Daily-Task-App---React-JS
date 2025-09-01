import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";
import MainLayout from "../layouts/MainLayouts";
import Attendance from "../pages/attendance/attendance";  


export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "attendance",
        element: <Attendance />,
      },
      {
        path: "profile",
        element: <h1>Profile Page</h1>,
      },
      {
        path: "settings",
        element: <h1>Settings Page</h1>,
      },
    ],
  },
]);
