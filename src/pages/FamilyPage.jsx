// src/pages/FamilyPage.jsx
import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { Pencil, Trash2 } from "lucide-react";

export default function FamilyPage() {
  const { members, addMember, editMember, deleteMember } =
    useContext(ExpenseContext);

  const [form, setForm] = useState({ name: "", age: "" });
  const [editing, setEditing] = useState(null);

  const submit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) return alert("Name required");
    if (!form.age || Number(form.age) <= 0) return alert("Valid age required");

    if (editing) {
      editMember(editing, { ...form });
      setEditing(null);
    } else {
      addMember({ ...form });
    }

    setForm({ name: "", age: "" });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-white mb-4">Family Details</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FORM */}
        <form onSubmit={submit} className="premium-card space-y-3">
          <input
            className="w-full p-2 rounded bg-white text-black border"
            placeholder="Member Name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          />

          <input
            className="w-full p-2 rounded bg-white text-black border"
            placeholder="Age"
            type="number"
            value={form.age}
            onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))}
          />

          <button className="w-full py-2 rounded text-white bg-blue-600 hover:bg-blue-700">
            {editing ? "Update Member" : "Add Member"}
          </button>
        </form>

        {/* LIST */}
        <div className="premium-card lg:col-span-2">
          <h3 className="font-semibold text-white mb-3">Members</h3>

          <div className="space-y-3">
            {members.length === 0 ? (
              <div className="text-gray-400">No members yet.</div>
            ) : (
              members.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between p-2 border-b border-white/10"
                >
                  <div>
                    <div className="font-medium text-white">{m.name}</div>
                    <div className="text-sm text-gray-400">Age: {m.age}</div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditing(m.id);
                        setForm({ name: m.name, age: m.age });
                      }}
                      className="p-2 rounded bg-blue-600 text-white"
                    >
                      <Pencil size={18} />
                    </button>

                    {m.id !== "me" && (
                      <button
                        onClick={() => deleteMember(m.id)}
                        className="p-2 rounded bg-red-600 text-white"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
