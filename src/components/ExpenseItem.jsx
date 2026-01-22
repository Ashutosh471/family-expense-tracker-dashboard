import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { Pencil, Trash2 } from "lucide-react";

export default function ExpenseItem({ expense }) {
  const { deleteExpense } = useContext(ExpenseContext);

  return (
    <div className="flex items-center justify-between p-3 border-b border-white/10">
      <div>
        <div className="font-medium text-white">{expense.title}</div>
        <div className="text-sm text-gray-400">
          {expense.category} • {expense.date}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="font-semibold text-white">₹{expense.amount}</span>

        <button
          onClick={() => deleteExpense(expense.id)}
          className="p-2 bg-red-600 rounded text-white"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
