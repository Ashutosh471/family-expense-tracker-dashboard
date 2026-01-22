// src/pages/IncomePage.jsx
import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

import {
  Briefcase,
  Coins,
  Building2,
  DollarSign,
  PiggyBank,
  GraduationCap,
  Wallet,
} from "lucide-react";

const INCOME_META = {
  Salary: { icon: <Briefcase size={18} />, color: "bg-indigo-300/20 text-indigo-300" },
  Business: { icon: <Building2 size={18} />, color: "bg-orange-300/20 text-orange-400" },
  Freelance: { icon: <Coins size={18} />, color: "bg-emerald-300/20 text-emerald-400" },
  "Rent Income": { icon: <Wallet size={18} />, color: "bg-blue-300/20 text-blue-400" },
  "Dividends / Investments": { icon: <PiggyBank size={18} />, color: "bg-yellow-300/20 text-yellow-500" },
  Pension: { icon: <DollarSign size={18} />, color: "bg-red-300/20 text-red-400" },
  Scholarship: { icon: <GraduationCap size={18} />, color: "bg-purple-300/20 text-purple-400" },
  Other: { icon: <DollarSign size={18} />, color: "bg-gray-300/20 text-gray-600" },
};

function IncomeItem({ inc, onDelete }) {
  return (
    <div className="flex items-center justify-between p-2 border-b border-white/10">
      <div>
        <div className="font-medium text-white">{inc.title}</div>
        <div className="text-sm text-gray-400">{inc.date}</div>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-semibold text-white">₹{inc.amount}</span>
        <button
          className="text-red-400 hover:underline"
          onClick={() => onDelete(inc.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default function IncomePage() {
  const { incomes, addIncome, deleteIncome } = useContext(ExpenseContext);

  const [form, setForm] = useState({
    title: "",
    category: "Salary",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.amount) return alert("Amount is required");

    const generatedTitle = form.title.trim() || form.category;

    addIncome({
      title: generatedTitle,
      category: form.category,
      amount: Number(form.amount),
      date: form.date,
    });

    setForm({
      title: "",
      category: "Salary",
      amount: "",
      date: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-white">Add Income</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT FORM */}
        <form onSubmit={submit} className="premium-card space-y-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-lg border border-white/10 ${INCOME_META[form.category].color}`}>
              {INCOME_META[form.category].icon}
            </div>

            <select
              className="flex-1 p-3 rounded-lg bg-white text-black border border-gray-300"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
            >
              {Object.keys(INCOME_META).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <input
            className="w-full p-3 bg-white text-black rounded-lg border border-gray-300"
            placeholder="Income Title (optional)"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          />

          <input
            className="w-full p-3 bg-white text-black rounded-lg border border-gray-300"
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
          />

          <input
            type="date"
            className="w-full p-3 bg-white text-black rounded-lg border border-gray-300"
            value={form.date}
            onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
          />

          <button className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg">
            Add Income
          </button>
        </form>

        {/* RIGHT LIST */}
        <div className="premium-card">
          <h3 className="font-semibold text-white mb-3">Recent Income</h3>

          {incomes.length === 0 ? (
            <div className="text-gray-400">No income yet.</div>
          ) : (
            incomes.map((inc) => (
              <IncomeItem key={inc.id} inc={inc} onDelete={deleteIncome} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
