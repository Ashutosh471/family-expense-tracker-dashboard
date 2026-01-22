// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";

// PAGES
import InsightsPage from "./pages/InsightsPage";
import BudgetPage from "./pages/BudgetPage";
import IncomePage from "./pages/IncomePage";
import ExpensesPage from "./pages/ExpensesPage";
import FamilyPage from "./pages/FamilyPage";
import SettingsPage from "./pages/SettingsPage";

import Sidebar from "./components/Sidebar";
import { ExpenseProvider } from "./context/ExpenseContext";

// =====================================
// LAYOUT WRAPPER (Sidebar always visible)
// =====================================
function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <Sidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <ExpenseProvider>
      <BrowserRouter>
        <Routes>

          {/* PUBLIC ROUTE */}
          <Route path="/" element={<LandingPage />} />

          {/* MAIN DASHBOARD WRAPPER */}
          <Route
            path="/dashboard"
            element={
              <DashboardLayout>
                <DashboardPage />
              </DashboardLayout>
            }
          />

          {/* SIDEBAR ROUTES */}
          <Route
            path="/insights"
            element={
              <DashboardLayout>
                <InsightsPage />
              </DashboardLayout>
            }
          />

          <Route
            path="/budget"
            element={
              <DashboardLayout>
                <BudgetPage />
              </DashboardLayout>
            }
          />

          <Route
            path="/income"
            element={
              <DashboardLayout>
                <IncomePage />
              </DashboardLayout>
            }
          />

          <Route
            path="/expenses"
            element={
              <DashboardLayout>
                <ExpensesPage />
              </DashboardLayout>
            }
          />

          <Route
            path="/family"
            element={
              <DashboardLayout>
                <FamilyPage />
              </DashboardLayout>
            }
          />

          <Route
            path="/settings"
            element={
              <DashboardLayout>
                <SettingsPage />
              </DashboardLayout>
            }
          />

        </Routes>
      </BrowserRouter>
    </ExpenseProvider>
  );
}
