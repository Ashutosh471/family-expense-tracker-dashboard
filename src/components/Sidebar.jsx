// src/components/Sidebar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  LayoutDashboard,
  BarChart3,
  Target,
  Wallet2,
  Users,
  ListTodo,
  Settings
} from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  const menu = [
    { name: "Dashboard", to: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Insights", to: "/insights", icon: <BarChart3 size={20} /> },
    { name: "Budget Planner", to: "/budget", icon: <Target size={20} /> },
    { name: "Add Income", to: "/income", icon: <Wallet2 size={20} /> },
    { name: "Expenses", to: "/expenses", icon: <ListTodo size={20} /> },
    { name: "Family Details", to: "/family", icon: <Users size={20} /> },
  ];

  return (
    <div className="w-60 bg-gray-900 text-gray-200 min-h-screen p-6 space-y-8 shadow-xl border-r border-white/10 relative">

      {/* HOME BUTTON */}
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
      >
        <Home size={18} className="text-white" />
        <span>Home</span>
      </button>

      {/* PROJECT TITLE */}
      <h1 className="text-2xl font-bold text-orange-400 mt-4">
        Family Expense Tracker
      </h1>

      {/* NAV LINKS */}
      <nav className="space-y-2 mt-4">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? "bg-orange-500 text-white shadow-lg"
                  : "hover:bg-white/10"
              }`
            }
          >
            <div className="w-8 h-8 flex items-center justify-center rounded-md bg-white/5">
              {item.icon}
            </div>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* SETTINGS */}
      <div className="absolute bottom-6 w-48">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-orange-500 text-white shadow-lg"
                : "hover:bg-white/10"
            }`
          }
        >
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </NavLink>
      </div>
    </div>
  );
}
