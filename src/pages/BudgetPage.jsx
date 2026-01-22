// src/pages/BudgetPage.jsx
import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function BudgetPage() {
  const { totalMonthlyIncome, totalExpensesThisMonth } = useContext(ExpenseContext);

  const [targetSavings, setTargetSavings] = useState(20); // default 20%
  const remaining = totalMonthlyIncome - totalExpensesThisMonth;

  const recommendedSaving = Math.round((targetSavings / 100) * totalMonthlyIncome);
  
  return (
    <div className="p-6 fade-in">
      <h2 className="text-3xl font-bold text-white mb-6">Budget Planner</h2>

      {/* Savings Target Card */}
      <div className="premium-card mb-8">
        <h3 className="font-semibold text-lg text-white mb-4">Set Savings Target</h3>

        <input
          type="range"
          min="5"
          max="50"
          value={targetSavings}
          onChange={(e) => setTargetSavings(e.target.value)}
          className="w-full"
        />

        <p className="text-gray-300 mt-3">
          Target Savings: <span className="text-yellow-400">{targetSavings}%</span>
        </p>

        <p className="text-white text-lg font-semibold mt-2">
          Recommended Savings: ₹{recommendedSaving}
        </p>
      </div>

      {/* Insights */}
      <div className="premium-card">
        <h3 className="font-semibold text-lg text-white mb-3">Budget Overview</h3>

        <p className="text-gray-300">Total Monthly Income: ₹{totalMonthlyIncome}</p>
        <p className="text-gray-300">Total Spent: ₹{totalExpensesThisMonth}</p>
        <p className="text-gray-300">Remaining Balance: ₹{remaining}</p>

        {remaining < recommendedSaving ? (
          <p className="text-red-400 font-medium mt-3">
            ⚠️ You cannot meet your savings target. Reduce expenses.
          </p>
        ) : (
          <p className="text-green-400 font-medium mt-3">
            ✔ You can meet your savings goal this month.
          </p>
        )}
      </div>
    </div>
  );
}
