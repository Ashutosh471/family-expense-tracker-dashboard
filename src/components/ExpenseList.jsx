import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import ExpenseItem from "./ExpenseItem";

export default function ExpenseList() {
  const { expenses } = useContext(ExpenseContext);

  return (
    <div className="bg-[#121212]/60 border border-white/10 rounded-xl p-6 fade-in max-h-[320px] overflow-y-auto">
      <h3 className="text-xl font-bold text-white mb-4">
        Recent Expenses
      </h3>

      <div className="space-y-3">
        {expenses.length === 0 ? (
          <div className="text-gray-400 text-center py-4">
            No expenses yet
          </div>
        ) : (
          expenses.map((e) => <ExpenseItem key={e.id} expense={e} />)
        )}
      </div>
    </div>
  );
}
