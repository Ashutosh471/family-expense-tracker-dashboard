// src/components/MonthlyExpensesChart.jsx
import React, { useContext, useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ExpenseContext } from "../context/ExpenseContext";

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function MonthlyExpensesChart() {
  const { expenses } = useContext(ExpenseContext);

  const data = useMemo(() => {
    if (!Array.isArray(expenses)) return [];

    const now = new Date();
    const year = now.getFullYear();
    const monthlyTotals = Array(12).fill(0);

    expenses.forEach((e) => {
      const amt = Number(e.amount) || 0;
      const d = new Date(e.date);
      if (!amt || isNaN(d.getTime()) || d.getFullYear() !== year) return;
      monthlyTotals[d.getMonth()] += amt;
    });

    return monthlyTotals.map((value, index) => ({
      month: MONTH_LABELS[index],
      amount: Math.round(value),
    }));
  }, [expenses]);

  const hasData = data.some((d) => d.amount > 0);

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 text-white">Monthly Spending Trend</h3>

      {!hasData ? (
        <div className="text-gray-400 text-sm">
          No expense data yet for this year. Start adding expenses to see the chart.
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
                formatter={(val) => [`₹${val}`, "Expenses"]}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#fb923c"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
