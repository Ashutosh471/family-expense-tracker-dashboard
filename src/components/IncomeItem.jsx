// src/components/IncomeItem.jsx
import React, { useState, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function IncomeItem({ income }) {
  const { deleteIncome, updateIncome } = useContext(ExpenseContext);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...income });

  const save = () => {
    updateIncome(income.id, { ...form, amount: Number(form.amount) });
    setEditing(false);
  };

  return (
    <div className="flex items-center justify-between p-2 bg-white/90 rounded">
      {editing ? (
        <div className="flex-1 grid grid-cols-2 gap-2">
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="p-1 border rounded" />
          <input value={form.amount} type="number" onChange={(e) => setForm({ ...form, amount: e.target.value })} className="p-1 border rounded" />
        </div>
      ) : (
        <div className="flex-1">
          <div className="font-medium">{income.title} • ₹{income.amount}</div>
          <div className="text-sm text-gray-600">{income.category} • {income.date}</div>
        </div>
      )}

      <div className="flex gap-2 items-center ml-3">
        {editing ? (
          <>
            <button onClick={save} className="px-2 py-1 bg-green-500 text-white rounded">Save</button>
            <button onClick={() => setEditing(false)} className="px-2 py-1 border rounded">Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setEditing(true)} className="px-2 py-1 border rounded">Edit</button>
            <button onClick={() => deleteIncome(income.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
          </>
        )}
      </div>
    </div>
  );
}
