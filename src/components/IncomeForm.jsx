// src/components/IncomeForm.jsx
import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import {
  Briefcase,
  HandCoins,
  Building2,
  DollarSign,
  PiggyBank,
  GraduationCap,
  WalletMinimal,
} from "lucide-react";

const INCOME_META = {
  Salary: { icon: <Briefcase size={18} />, color: "bg-indigo-300/20 text-indigo-300" },
  Business: { icon: <Building2 size={18} />, color: "bg-orange-300/20 text-orange-400" },
  Freelance: { icon: <HandCoins size={18} />, color: "bg-emerald-300/20 text-emerald-400" },
  "Rent Income": { icon: <WalletMinimal size={18} />, color: "bg-blue-300/20 text-blue-400" },
  "Dividends / Investments": { icon: <PiggyBank size={18} />, color: "bg-yellow-300/20 text-yellow-500" },
  Pension: { icon: <DollarSign size={18} />, color: "bg-red-300/20 text-red-400" },
  Scholarship: { icon: <GraduationCap size={18} />, color: "bg-purple-300/20 text-purple-400" },
  Other: { icon: <DollarSign size={18} />, color: "bg-gray-300/20 text-gray-600" },
};

export default function IncomeForm() {
  const { addIncome } = useContext(ExpenseContext);

  const [form, setForm] = useState({
    title: "",
    category: "Salary",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.amount) return alert("Amount is required");

    const finalTitle = form.title.trim() || form.category;

    addIncome({
      title: finalTitle,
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

  const meta = INCOME_META[form.category];

  return (
    <form onSubmit={submit} className="space-y-5">
      <h3 className="text-xl font-semibold text-white">Add Income</h3>

      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-lg border border-white/10 ${meta.color}`}>
          {meta.icon}
        </div>

        <select
          className="p-3 flex-1 rounded-lg border border-gray-700 bg-[#2c3340] text-white"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {Object.keys(INCOME_META).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <input
        className="w-full p-3 rounded-lg border border-gray-700 bg-[#2c3340] text-white placeholder-gray-400"
        placeholder="Income Title (e.g., Salary)"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        className="w-full p-3 rounded-lg border border-gray-700 bg-[#2c3340] text-white placeholder-gray-400"
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <input
        type="date"
        className="w-full p-3 rounded-lg border border-gray-700 bg-[#2c3340] text-white"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <button className="w-full py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700">
        Add Income
      </button>
    </form>
  );
}
