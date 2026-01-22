import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function ExpenseForm() {
  const { addExpense, members } = useContext(ExpenseContext);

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
    <form onSubmit={submit} className="space-y-4">
      <h3 className="text-xl font-bold text-white">Add New Expense</h3>

      <input
        className="w-full p-3 rounded bg-white text-black border"
        placeholder="Expense Title"
        value={form.title}
        onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
      />

      <input
        className="w-full p-3 rounded bg-white text-black border"
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
      />

      <select
        className="w-full p-3 rounded bg-white text-black border"
        value={form.category}
        onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
      >
        <option>General</option>
        <option>Groceries</option>
        <option>Transport</option>
        <option>Bills</option>
        <option>Food</option>
      </select>

      <select
        className="w-full p-3 rounded bg-white text-black border"
        value={form.memberId}
        onChange={(e) => setForm((p) => ({ ...p, memberId: e.target.value }))}
      >
        {members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>

      <button className="w-full py-3 rounded bg-orange-500 text-white hover:bg-orange-600">
        Add Expense
      </button>
    </form>
  );
}
