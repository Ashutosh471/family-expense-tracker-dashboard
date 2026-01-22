// src/components/HalfYearChart.jsx
import React, { useContext, useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { ExpenseContext } from "../context/ExpenseContext";

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function HalfYearChart() {
  const { expenses, incomes } = useContext(ExpenseContext);

  const data = useMemo(() => {
    const now = new Date();
    const result = [];

    // last 6 months including current
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      result.push({
        key,
        label: `${MONTH_LABELS[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`,
        income: 0,
        expenses: 0,
      });
    }

    const byKey = Object.fromEntries(result.map((r) => [r.key, r]));

    incomes.forEach((inc) => {
      const amt = Number(inc.amount) || 0;
      const d = new Date(inc.date);
      if (!amt || isNaN(d.getTime())) return;
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (byKey[key]) byKey[key].income += amt;
    });

    expenses.forEach((e) => {
      const amt = Number(e.amount) || 0;
      const d = new Date(e.date);
      if (!amt || isNaN(d.getTime())) return;
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (byKey[key]) byKey[key].expenses += amt;
    });

    return result.map((r) => ({
      month: r.label,
      income: Math.round(r.income),
      expenses: Math.round(r.expenses),
    }));
  }, [expenses, incomes]);

  const hasData = data.some((d) => d.income > 0 || d.expenses > 0);

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 text-white">
        Last 6 Months – Income vs Expenses
      </h3>

      {!hasData ? (
        <div className="text-gray-400 text-sm">
          Add some income and expenses to see the 6-month comparison.
        </div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2f3646" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#020617",
                  border: "1px solid #4b5563",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                formatter={(val, name) => [`₹${val}`, name === "income" ? "Income" : "Expenses"]}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="income"
                name="Income"
                stroke="#22c55e"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#fb923c"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
