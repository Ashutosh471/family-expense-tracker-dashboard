// src/components/CategoryPieChart.jsx
import React, { useContext, useMemo } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = [
  "#ff9f43", "#feca57", "#1dd1a1",
  "#54a0ff", "#5f27cd", "#ff6b6b",
  "#48dbfb", "#2ecc71", "#e67e22",
];

export default function CategoryPieChart() {
  const { expenses } = useContext(ExpenseContext);

  /* Convert expenses → donut data */
  const donutData = useMemo(() => {
    return expenses.map((e) => ({
      name: e.title,
      amount: Number(e.amount),
    }));
  }, [expenses]);

  const total = donutData.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="w-full">
      <h3 className="text-xl font-bold text-white mb-4">
        Expense Breakdown
      </h3>

      {!donutData.length ? (
        <p className="text-gray-300">No expenses added yet.</p>
      ) : (
        <>
          {/* ----------------------------- */}
          {/*  CLEAN DONUT — NO OVERLAP    */}
          {/* ----------------------------- */}
          <div className="h-[330px] relative">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={donutData}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}     // donut hole
                  outerRadius={110}
                  label={false}        // ❌ No labels
                  labelLine={false}    // ❌ No lines
                  paddingAngle={2}
                >
                  {donutData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={COLORS[i % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(v, n, item) => [
                    `₹${v}`,
                    item.payload.name,
                  ]}
                  contentStyle={{
                    background: "#1f2937",
                    border: "1px solid #ffffff30",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center label inside donut */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-sm text-gray-300">Total</p>
              <p className="text-2xl font-bold text-white">
                ₹{total}
              </p>
            </div>
          </div>

          {/* --------------------------------- */}
          {/*   CLEAN LEGEND (3 column layout)  */}
          {/* --------------------------------- */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5 text-sm">
            {donutData.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-white">
                <span
                  className="w-3 h-3 rounded-sm"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                <span className="truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
