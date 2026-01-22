import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

// Icons (safe)
import {
  Home,
  ShoppingBag,
  Lightbulb,
  Wifi,
  Smartphone,
  Heart,
  BookOpen,
  Car,
  PiggyBank,
  BadgeDollarSign,
} from "lucide-react";

/*--------------------------------------------------
  ICON SELECTOR
--------------------------------------------------*/
function getIconForTitle(title) {
  const t = title.toLowerCase();

  if (t.includes("rent") || t.includes("emi") || t.includes("house")) return <Home size={18} />;
  if (t.includes("grocery") || t.includes("food") || t.includes("snack")) return <ShoppingBag size={18} />;
  if (t.includes("electric") || t.includes("bill")) return <Lightbulb size={18} />;
  if (t.includes("internet") || t.includes("wifi")) return <Wifi size={18} />;
  if (t.includes("mobile")) return <Smartphone size={18} />;
  if (t.includes("school") || t.includes("college") || t.includes("coaching")) return <BookOpen size={18} />;
  if (t.includes("transport") || t.includes("travel") || t.includes("fuel")) return <Car size={18} />;
  if (t.includes("health") || t.includes("medicine") || t.includes("medical")) return <Heart size={18} />;
  if (t.includes("saving")) return <PiggyBank size={18} />;
  if (t.includes("emergency")) return <BadgeDollarSign size={18} />;

  return <ShoppingBag size={18} />;
}

/*--------------------------------------------------
  AGE GROUPS
--------------------------------------------------*/
const AGE_GROUP_WEIGHTS = {
  toddler: {
    "Baby Food & Care": 3,
    "Medicine": 2,
  },
  kid: {
    "School Fees": 4,
    "Snacks": 2,
    "Transport (School)": 1,
  },
  youth: {
    "College / Coaching": 4,
    "Mobile Recharge": 1,
    "Transport": 2,
    "Snacks & Food Outside": 2,
  },
  adult: {
    "Personal Transport": 2,
    "Personal Expenses": 2,
    "Mobile Recharge": 1,
    "Health / Fitness": 2,
  },
  mid: {
    "Health Checkups": 3,
    "Medicine": 3,
    "Travel & Visits": 1,
  },
  senior: {
    "Medicine": 4,
    "Health Checkups": 3,
    "Support & Care": 1,
  },
};

function getAgeGroup(age) {
  if (age <= 5) return "toddler";
  if (age <= 17) return "kid";
  if (age <= 25) return "youth";
  if (age <= 40) return "adult";
  if (age <= 60) return "mid";
  return "senior";
}

/*--------------------------------------------------
  FINAL AI LOGIC (INCOME SAFE)
--------------------------------------------------*/
function buildAIPlan(income, membersInput) {
  if (!income || income <= 0) return { items: [], total: 0 };

  let members =
    membersInput && membersInput.length
      ? membersInput
      : [{ id: "me", name: "You", age: 25 }];

  let available = income; // AI MUST NEVER EXCEED THIS
  const items = [];

  /*-------------------------
    1. FIXED HOUSEHOLD COSTS
  --------------------------*/
  const fixed = [
    { title: "House Rent / EMI", min: 3000, max: 8000 },
    { title: "Groceries & Essentials", min: 2000, max: 5000 },
    { title: "Electricity, Internet & Bills", min: 800, max: 2500 },
    { title: "Savings & Emergency Fund", min: 500, max: 2000 },
  ];

  const push = (item, member) => {
    let amount = Math.floor(item.min + Math.random() * (item.max - item.min));

    if (amount > available) return; // STOP if crossing income

    items.push({
      title: item.title,
      amount,
      memberName: member || null,
      group: member ? "Per Member Needs" : "Household Essentials",
    });

    available -= amount;
  };

  fixed.forEach((fx) => push(fx));

  /*-------------------------
    2. PER-MEMBER NEEDS
  --------------------------*/
  members.forEach((m) => {
    const age = Number(m.age) || 25;
    const groupKey = getAgeGroup(age);
    const weights = AGE_GROUP_WEIGHTS[groupKey];

    const entries = Object.entries(weights);
    const sum = entries.reduce((s, [, w]) => s + w, 0);

    entries.forEach(([title, weight]) => {
      let amount = Math.floor((income * 0.1 * weight) / sum);

      if (amount > available) return;

      items.push({
        title,
        amount,
        memberName: m.name,
        group: "Per Member Needs",
      });

      available -= amount;
    });
  });

  return {
    items,
    total: income - available,
  };
}

/*--------------------------------------------------
  MAIN COMPONENT
--------------------------------------------------*/
export default function AIPicker() {
  const { totalMonthlyIncome, members, addExpense } = useContext(ExpenseContext);

  const [plan, setPlan] = useState([]);
  const [total, setTotal] = useState(0);

  const handleGenerate = () => {
    if (!totalMonthlyIncome || totalMonthlyIncome <= 0)
      return alert("Please add income first!");

    const { items, total } = buildAIPlan(totalMonthlyIncome, members);
    setPlan(items);
    setTotal(total);
  };

  const handleAddAll = () => {
    if (!plan.length) return;

    plan.forEach((item) => {
      addExpense({
        title: item.memberName
          ? `${item.title} (${item.memberName})`
          : item.title,
        amount: item.amount,
        category: "AI Suggested",
        date: new Date().toISOString().slice(0, 10),
      });
    });

    alert("AI expenses added successfully!");
  };

  return (
    <div className="text-white">
      <h3 className="text-xl font-bold mb-2">AI Monthly Smart Planner</h3>
      <p className="text-sm text-gray-300 mb-4">
        Smart AI generates realistic expenses for each family member, strictly within your income.
      </p>

      <button
        onClick={handleGenerate}
        className="px-4 py-2 bg-orange-500 rounded-lg hover:bg-orange-600"
      >
        Generate Smart Plan
      </button>

      {plan.length > 0 && (
        <>
          <div className="mt-4 flex justify-between items-center">
            <span className="text-sm text-gray-300">Total Planned:</span>
            <span className="text-lg font-semibold text-orange-300">₹{total}</span>
          </div>

          <button
            onClick={handleAddAll}
            className="mt-3 px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700 w-full"
          >
            Add All to Expenses
          </button>

          <div className="mt-5 space-y-4 max-h-72 overflow-y-auto pr-2">
            {/* Household Essentials */}
            <div>
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Household Essentials</h4>

              {plan
                .filter((p) => !p.memberName)
                .map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 bg-white/10 rounded-lg border border-white/10 mb-2"
                  >
                    <div className="flex items-center gap-2">
                      {getIconForTitle(item.title)}
                      <span>{item.title}</span>
                    </div>
                    <span className="font-semibold text-orange-200">₹{item.amount}</span>
                  </div>
                ))}
            </div>

            {/* Per Member Needs */}
            <div>
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Per Member Needs</h4>

              {plan
                .filter((p) => p.memberName)
                .map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 bg-white/5 rounded-lg border border-white/10 mb-2"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        {getIconForTitle(item.title)}
                        <span>{item.title}</span>
                      </div>
                      <span className="text-xs text-gray-400">For: {item.memberName}</span>
                    </div>

                    <span className="font-semibold text-emerald-200">₹{item.amount}</span>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
