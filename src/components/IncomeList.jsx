// src/components/IncomeList.jsx
import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import IncomeItem from "./IncomeItem";

export default function IncomeList() {
  const { incomes } = useContext(ExpenseContext);

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-200">Recent Income</h3>
      {incomes.length === 0 ? (
        <div className="text-gray-400">No incomes added</div>
      ) : (
        incomes.map((i) => <IncomeItem key={i.id} income={i} />)
      )}
    </div>
  );
}
