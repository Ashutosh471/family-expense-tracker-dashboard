import React from "react";
import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";

export default function HomeButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/")}
      className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20
                 rounded-xl text-white hover:bg-white/20 transition shadow-lg"
    >
      <Home size={18} />
      Home
    </button>
  );
}
