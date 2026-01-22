// src/context/ExpenseContext.jsx
import React, { createContext, useEffect, useState, useRef } from "react";

export const ExpenseContext = createContext();

const STORAGE_KEY = "family-expense-tracker-final-v1"; // permanent storage key

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [members, setMembers] = useState([]);

  const isInitialLoad = useRef(true);

  // ----------------------------
  // LOAD FROM LOCAL STORAGE
  // ----------------------------
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);

    // First-time users → initialize
    if (!raw) {
      const initial = {
        expenses: [],
        incomes: [],
        members: [{ id: "me", name: "You", age: 25 }],
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      setExpenses(initial.expenses);
      setIncomes(initial.incomes);
      setMembers(initial.members);
      return;
    }

    // Existing users
    try {
      const parsed = JSON.parse(raw);

      setExpenses(parsed.expenses || []);
      setIncomes(parsed.incomes || []);
      setMembers(parsed.members || [{ id: "me", name: "You", age: 25 }]);
    } catch (err) {
      console.error("ERROR parsing storage → resetting data");
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  // ----------------------------
  // SAVE TO STORAGE
  // ----------------------------
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }

    const data = { expenses, incomes, members };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [expenses, incomes, members]);

  // ----------------------------
  // MONTHLY CALCULATIONS
  // ----------------------------
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${now.getMonth()}`;

  const thisMonthIncomes = incomes.filter((i) => {
    const d = new Date(i.date);
    return `${d.getFullYear()}-${d.getMonth()}` === monthKey;
  });

  const totalMonthlyIncome = thisMonthIncomes.reduce(
    (sum, i) => sum + Number(i.amount),
    0
  );

  const savings = Math.round(totalMonthlyIncome * 0.1);

  const totalExpensesThisMonth = expenses.reduce((sum, e) => {
    const d = new Date(e.date);
    return `${d.getFullYear()}-${d.getMonth()}` === monthKey
      ? sum + Number(e.amount)
      : sum;
  }, 0);

  const availableBalance =
    totalMonthlyIncome - savings - totalExpensesThisMonth;

  // ----------------------------
  // CRUD ACTIONS
  // ----------------------------
  const addExpense = (expense) =>
    setExpenses((p) => [{ ...expense, id: Date.now().toString() }, ...p]);

  const updateExpense = (id, updated) =>
    setExpenses((p) => p.map((e) => (e.id === id ? { ...e, ...updated } : e)));

  const deleteExpense = (id) =>
    setExpenses((p) => p.filter((e) => e.id !== id));

  const addIncome = (income) =>
    setIncomes((p) => [{ ...income, id: Date.now().toString() }, ...p]);

  const updateIncome = (id, updated) =>
    setIncomes((p) => p.map((i) => (i.id === id ? { ...i, ...updated } : i)));

  const deleteIncome = (id) =>
    setIncomes((p) => p.filter((i) => i.id !== id));

  const addMember = (member) =>
    setMembers((p) => [{ id: Date.now().toString(), ...member }, ...p]);

  const editMember = (id, updated) =>
    setMembers((p) => p.map((m) => (m.id === id ? { ...m, ...updated } : m)));

  const deleteMember = (id) => {
    if (id === "me") return;

    setMembers((p) => p.filter((m) => m.id !== id));

    // reassign member expenses
    setExpenses((p) =>
      p.map((e) => (e.memberId === id ? { ...e, memberId: "me" } : e))
    );
  };

  // ----------------------------
  // RESET EVERYTHING (Settings Page)
  // ----------------------------
  const resetAllData = () => {
    if (!confirm("Are you sure you want to reset ALL data? This cannot be undone.")) {
      return;
    }

    const initial = {
      expenses: [],
      incomes: [],
      members: [{ id: "me", name: "You", age: 25 }],
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));

    setExpenses([]);
    setIncomes([]);
    setMembers([{ id: "me", name: "You", age: 25 }]);
  };

  // ----------------------------
  // EXPORT PROVIDER
  // ----------------------------
  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        incomes,
        members,

        addExpense,
        updateExpense,
        deleteExpense,

        addIncome,
        updateIncome,
        deleteIncome,

        addMember,
        editMember,
        deleteMember,

        resetAllData,

        totalMonthlyIncome,
        totalExpensesThisMonth,
        savings,
        availableBalance,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}
