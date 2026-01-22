// src/pages/InsightsPage.jsx
import React, { useContext, useMemo } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import {
  Home,
  ShoppingBag,
  Heart,
  Car,
  Smartphone,
  PiggyBank,
  Wallet,
  Utensils,
  Activity,
} from "lucide-react";

// ----------------- ICON HELPER -----------------
function getIcon(title) {
  const t = title.toLowerCase();

  if (t.includes("rent") || t.includes("emi")) return <Home size={14} />;
  if (t.includes("grocery") || t.includes("food")) return <ShoppingBag size={14} />;
  if (t.includes("medicine") || t.includes("health")) return <Heart size={14} />;
  if (t.includes("mobile")) return <Smartphone size={14} />;
  if (t.includes("travel") || t.includes("transport")) return <Car size={14} />;
  if (t.includes("saving") || t.includes("fund")) return <PiggyBank size={14} />;
  if (t.includes("snack") || t.includes("restaurant")) return <Utensils size={14} />;
  if (t.includes("personal")) return <Wallet size={14} />;

  return <Activity size={14} />;
}

// ----------------- COLORS -----------------
const COLORS = [
  "#ff9f43",
  "#feca57",
  "#1dd1a1",
  "#54a0ff",
  "#5f27cd",
  "#ff6b6b",
  "#48dbfb",
  "#2ecc71",
  "#e67e22",
  "#9b59b6",
];

export default function InsightsPage() {
  const {
    expenses,
    totalMonthlyIncome,
    totalExpensesThisMonth,
    savings,
  } = useContext(ExpenseContext);

  /* --------------------------
     DATA FOR PIE (BY TITLE)
  --------------------------- */
  const pieData = useMemo(() => {
    const map = {};

    expenses.forEach((e) => {
      const key = e.title ?? "Other";
      map[key] = (map[key] || 0) + Number(e.amount);
    });

    return Object.entries(map).map(([title, amount]) => ({
      title,
      amount,
      icon: getIcon(title),
    }));
  }, [expenses]);

  /* --------------------------
     BAR CHART DATA
  --------------------------- */
  const barData = [
    {
      name: "This Month",
      Income: totalMonthlyIncome,
      Expenses: totalExpensesThisMonth,
      Savings: savings,
    },
  ];

  return (
    <div className="p-6 fade-in">
      <h2 className="text-3xl font-bold text-white mb-6">Insights</h2>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card title="Total Income" amount={totalMonthlyIncome} />
        <Card title="Total Expenses" amount={totalExpensesThisMonth} />
        <Card title="Savings" amount={savings} />
      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* PIE CHART – NO LABELS ON DONUT (NO OVERLAP) */}
        <div className="premium-card">
          <h3 className="font-semibold text-lg text-white mb-4">
            Expense Breakdown (By Title)
          </h3>

          {!pieData.length ? (
            <p className="text-gray-400">No expenses yet</p>
          ) : (
            <>
              <div className="h-72">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="amount"
                      nameKey="title"
                      innerRadius={60}
                      outerRadius={110}
                      // 👇 key change: no label, no labelLine
                      label={false}
                      labelLine={false}
                      paddingAngle={2}
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value, name, item) => [
                        `₹${value}`,
                        item.payload.title,
                      ]}
                      contentStyle={{
                        background: "#1f2937",
                        borderRadius: "8px",
                        border: "1px solid #ffffff20",
                      }}
                      labelStyle={{ color: "white" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* CLEAN MULTI-COLUMN LEGEND WITH FULL NAMES */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4 text-sm">
                {pieData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white">
                    <span
                      className="w-3 h-3 rounded-sm"
                      style={{ background: COLORS[i % COLORS.length] }}
                    ></span>
                    <span className="flex items-center gap-1">
                      {item.icon}
                      <span className="truncate max-w-[9rem] md:max-w-[11rem]">
                        {item.title}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* BAR CHART */}
        <div className="premium-card">
          <h3 className="font-semibold text-lg text-white mb-4">
            Income vs Expenses (This Month)
          </h3>

          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Bar dataKey="Income" fill="#1dd1a1" />
                <Bar dataKey="Expenses" fill="#ff6b6b" />
                <Bar dataKey="Savings" fill="#54a0ff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI INSIGHTS */}
      <div className="premium-card mt-8">
        <h3 className="font-semibold text-lg text-white mb-2">AI Insights</h3>

        {totalExpensesThisMonth > totalMonthlyIncome ? (
          <p className="text-red-400 font-medium">
            ⚠ You have overspent this month.
          </p>
        ) : totalExpensesThisMonth > totalMonthlyIncome * 0.7 ? (
          <p className="text-yellow-400 font-medium">
            ⚠ You are close to exceeding your budget.
          </p>
        ) : (
          <p className="text-green-400 font-medium">
            ✔ You are spending wisely this month.
          </p>
        )}
      </div>
    </div>
  );
}

/* CARD COMPONENT */
function Card({ title, amount }) {
  return (
    <div className="premium-card text-center">
      <h3 className="text-gray-300">{title}</h3>
      <p className="text-3xl font-bold text-white mt-2">₹{amount}</p>
    </div>
  );
}
