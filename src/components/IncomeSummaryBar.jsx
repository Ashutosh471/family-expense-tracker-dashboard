import React from "react";
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function IncomeSummaryBar() {
  const { totalMonthlyIncome, savings, availableBalance } =
    useContext(ExpenseContext);

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">

      <div className="bg-white/10 p-4 rounded-xl">
        <div className="text-gray-300 text-sm">Monthly Income</div>
        <div className="text-2xl font-bold text-green-400">₹{totalMonthlyIncome}</div>
      </div>

      <div className="bg-white/10 p-4 rounded-xl">
        <div className="text-gray-300 text-sm">Savings (10%)</div>
        <div className="text-2xl font-bold text-blue-400">₹{savings}</div>
      </div>

      <div className="bg-white/10 p-4 rounded-xl">
        <div className="text-gray-300 text-sm">Available to Spend</div>
        <div className="text-2xl font-bold text-yellow-400">₹{availableBalance}</div>
      </div>

    </div>
  );
}
