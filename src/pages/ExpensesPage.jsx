// src/pages/ExpensesPage.jsx
import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

function ExpenseRow({ e, onDelete }) {
  return (
    <div className="flex items-center justify-between p-2 border-b border-white/10">
      <div>
        <div className="font-medium text-white">{e.title}</div>
        <div className="text-sm text-gray-400">
          {e.category} • {e.date}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-semibold text-white">₹{e.amount}</span>
        <button className="text-red-400" onClick={() => onDelete(e.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default function ExpensesPage() {
  const { expenses, addExpense, deleteExpense, members } = useContext(ExpenseContext);

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "General",
    memberId: "me",
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return alert("Fill all fields");

    addExpense({
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      memberId: form.memberId,
      date: new Date().toISOString().slice(0, 10),
    });

    setForm({ title: "", amount: "", category: "General", memberId: "me" });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-white mb-4">Expenses</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ADD FORM */}
        <form onSubmit={submit} className="premium-card">
          <input
            className="w-full p-2 rounded bg-white text-black border mb-2"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
          />

          <input
            className="w-full p-2 rounded bg-white text-black border mb-2"
            placeholder="Amount"
            type="number"
            value={form.amount}
            onChange={(e) => setForm((s) => ({ ...s, amount: e.target.value }))}
          />

          <select
            className="w-full p-2 rounded bg-white text-black border mb-2"
            value={form.category}
            onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
          >
            <option>General</option>
            <option>Groceries</option>
            <option>Transport</option>
            <option>Bills</option>
          </select>

          <select
            className="w-full p-2 rounded bg-white text-black border mb-4"
            value={form.memberId}
            onChange={(e) => setForm((s) => ({ ...s, memberId: e.target.value }))}
          >
            {members.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>

          <button className="w-full py-2 bg-orange-500 rounded text-white">
            Add Expense
          </button>
        </form>

        {/* LIST */}
        <div className="premium-card lg:col-span-2">
          <h3 className="font-semibold mb-3 text-white">Recent Expenses</h3>
          <div className="max-h-80 overflow-y-auto">
            {expenses.length === 0 ? (
              <div className="text-gray-400">No expenses yet.</div>
            ) : (
              expenses.map((e) => (
                <ExpenseRow key={e.id} e={e} onDelete={deleteExpense} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
