// src/pages/DashboardPage.jsx
import React, { useContext } from "react";
import Header from "../components/Header";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import AIPicker from "../components/AIPicker";
import MonthlyExpensesChart from "../components/MonthlyExpensesChart";
import HalfYearChart from "../components/HalfYearChart";
import CategoryPieChart from "../components/CategoryPieChart";
import IncomeSummary from "../components/IncomeSummary";
import { ExpenseContext } from "../context/ExpenseContext";

export default function DashboardPage() {
  const { totalMonthlyIncome, savings, availableBalance, totalExpensesThisMonth } =
    useContext(ExpenseContext);

  return (
    <div className="fade-in space-y-10">
      {/* Neon Header */}
      <Header title="Family Expense Tracker Dashboard" glow />

      {/* Premium Neon Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <IncomeSummary label="Total Income" value={totalMonthlyIncome} icon="wallet" bright />
        <IncomeSummary label="Savings (10%)" value={savings} icon="piggy" accent="emerald" bright />
        <IncomeSummary label="Available" value={availableBalance} icon="coins" accent="yellow" bright />
        <IncomeSummary
          label="Expenses This Month"
          value={totalExpensesThisMonth}
          icon="arrow-up"
          accent="rose"
          bright
        />
              </div>

      {/* AI Planner */}
      <div className="premium-neon-card">
        <AIPicker />
      </div>

      {/* Add Expense */}
      <div className="premium-neon-card">
        <ExpenseForm />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="premium-neon-card">
          <MonthlyExpensesChart />
        </div>

        <div className="premium-neon-card">
          <HalfYearChart />
        </div>

        <div className="premium-neon-card lg:col-span-2">
          <CategoryPieChart />
        </div>
      </div>

      {/* Expense List */}
      <div className="premium-neon-card max-h-80 overflow-y-auto">
        <ExpenseList />
      </div>
    </div>
  );
}

