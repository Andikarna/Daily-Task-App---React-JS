import type { ReactNode } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import DT from "../assets/DT_profile.png";
import {
  MdDashboard,
  MdPerson,
  MdSettings,
  MdAssignment,
  MdCalendarToday,
  MdNotifications,
  MdHelp,
  MdLogout,
  MdGroup,
  MdBarChart,
  MdAssignmentTurnedIn,
} from "react-icons/md";

type MainLayoutProps = {
  children?: ReactNode;
};

const menuItems = [
  { to: "/dashboard", label: "Dashboard", icon: <MdDashboard size={20} /> },
  { to: "/attendance", label: "Attendance", icon: <MdAssignmentTurnedIn size={20} /> },
  { to: "/tasks", label: "Tasks", icon: <MdAssignment size={20} /> },
  { to: "/calendar", label: "Calendar", icon: <MdCalendarToday size={20} /> },
  { to: "/team", label: "Team", icon: <MdGroup size={20} /> },
  { to: "/reports", label: "Reports", icon: <MdBarChart size={20} /> },
  { to: "/notifications", label: "Notifications", icon: <MdNotifications size={20} /> },
  { to: "/profile", label: "Profile", icon: <MdPerson size={20} /> },
  { to: "/settings", label: "Settings", icon: <MdSettings size={20} /> },
  { to: "/help", label: "Help", icon: <MdHelp size={20} /> },
];

export default function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();

  return (
    <div className="flex h-screen w-full bg-gray-100">
      {/* Sidebar */}
      <aside className="w-56 min-w-[180px] bg-blue-100 text-gray-800 flex flex-col py-6 shadow-md border-r border-gray-200">
        {/* Logo */}
        <div className="mb-8 px-4 flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shadow mb-2 overflow-hidden">
            <img
              src={DT}
              alt="Daily Task Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-lg font-bold text-blue-800">Daily Task</h1>
          <span className="text-xs text-gray-500 mt-1">
            Productivity Platform
          </span>
        </div>

        {/* Menu */}
        <nav className="flex flex-col space-y-1 px-2">
          {menuItems.map((item) => {
            const isActive = location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all
                  ${isActive
                    ? "bg-blue-200 text-blue-800 shadow-sm"
                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
                  }
                `}
              >
                <span
                  className={`${isActive ? "text-blue-700" : "text-gray-500"
                    }`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-lg font-semibold text-blue-800 tracking-wide">
            Welcome Back!
          </h2>

          {/* Right side - profile, notifications, logout */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative text-gray-600 hover:text-blue-700">
              <MdNotifications size={24} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                3
              </span>
            </button>

            {/* Profile with Initials */}
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                DT
              </div>
              <span className="text-sm font-medium text-gray-700">Andi</span>
            </div>

            {/* Logout */}
            <button className="flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white rounded-md shadow hover:bg-red-700 transition text-sm">
              <MdLogout size={18} />
              Logout
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 bg-white rounded-lg m-4 sm:m-6 shadow min-w-0">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
