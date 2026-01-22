// src/pages/SettingsPage.jsx
import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function SettingsPage() {
  const { resetAllData } = useContext(ExpenseContext);

  const [theme, setTheme] = useState(
    localStorage.getItem("demo_theme") || "dark"
  );

  const saveTheme = (t) => {
    setTheme(t);
    localStorage.setItem("demo_theme", t);
    alert("Theme saved (demo only)");
  };

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-semibold mb-6">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* THEME CARD */}
        <div className="premium-card">
          <h3 className="font-semibold mb-3">Theme</h3>

          <div className="flex gap-3">
            <button
              onClick={() => saveTheme("dark")}
              className={`px-3 py-2 rounded ${
                theme === "dark"
                  ? "bg-orange-500 text-white"
                  : "bg-white/10 text-white"
              }`}
            >
              Dark
            </button>

            <button
              onClick={() => saveTheme("light")}
              className={`px-3 py-2 rounded ${
                theme === "light"
                  ? "bg-orange-500 text-white"
                  : "bg-white/10 text-white"
              }`}
            >
              Light
            </button>
          </div>
        </div>

        {/* RESET DATA CARD */}
        <div className="premium-card">
          <h3 className="font-semibold mb-3">Reset Application</h3>
          <p className="text-gray-300 mb-4">
            This will permanently delete all income, expense, and family data.
          </p>

          <button
            onClick={resetAllData}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
          >
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
}
