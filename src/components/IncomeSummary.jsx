// src/components/IncomeSummary.jsx
import React from "react";
import { Wallet2, PiggyBank, Coins, ArrowUpCircle } from "lucide-react";

const icons = {
  wallet: <Wallet2 size={26} />,
  piggy: <PiggyBank size={26} />,
  coins: <Coins size={26} />,
  "arrow-up": <ArrowUpCircle size={26} />,
};

export default function IncomeSummary({ label, value, icon = "wallet", accent = "blue", bright }) {
  return (
    <div
      className={`
      rounded-xl p-5 transition-all shadow-lg 
      bg-white/10 border border-white/20 backdrop-blur-xl 
      hover:shadow-neon-${accent} hover:border-${accent}-400
      ${bright ? "glow-card" : ""}
    `}
    >
      {/* Icon */}
      <div
        className={`
        w-12 h-12 rounded-xl flex items-center justify-center 
        bg-${accent}-500/20 text-${accent}-300
        shadow-inner
      `}
      >
        {icons[icon]}
      </div>

      {/* Text */}
      <div className="mt-3">
        <p className="text-gray-300 text-sm">{label}</p>
        <p className="text-2xl font-bold text-white">₹{value}</p>
      </div>
    </div>
  );
}
