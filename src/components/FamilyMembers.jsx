// src/components/FamilyMembers.jsx
import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function FamilyMembers() {
  const { members = [] } = useContext(ExpenseContext);

  const filtered = members.filter((m) => m.name?.trim().toLowerCase() !== "you");

  if (!filtered.length) return <div className="text-gray-300 text-sm">No members added yet</div>;

  return (
    <div className="space-y-2">
      {filtered.map((m) => (
        <div key={m.id} className="p-3 rounded bg-white/5 border border-white/6 text-white">
          <div className="font-medium">{m.name}</div>
          <div className="text-sm text-gray-300">Age: {m.age}</div>
          <div className="text-sm text-gray-300">{m.relationship || "Relationship: —"}</div>
        </div>
      ))}
    </div>
  );
}
