// src/layouts/AppLayout.jsx
import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header />
        {children}
      </main>
    </div>
  );
}
