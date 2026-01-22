import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  /* Smooth Scroll */
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.matches("span[data-scroll]")) return;

      const id = e.target.getAttribute("data-scroll");
      const el = document.getElementById(id);
      if (!el) return;

      e.preventDefault();
      window.scrollTo({
        top: el.offsetTop - 40,
        behavior: "smooth",
      });
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7926d] fade-in">

      {/* HERO SECTION */}
      <div id="hero" className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-[#121212] bg-gradient-to-br from-[#121212] to-[#1c1c1c] rounded-2xl p-10 shadow-2xl flex flex-col lg:flex-row gap-10 transition-all">

          {/* LEFT SIDE */}
          <div className="flex-1 flex flex-col justify-center text-white">

            {/* NAVBAR */}
            <header className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-extrabold tracking-wide">
                Family Expense{" "}
                <span className="text-[#f7926d] drop-shadow-lg">
                  Tracker Dashboard
                </span>
              </h2>

              <nav className="hidden md:flex gap-6 text-gray-300">
                <NavItem label="Home" scroll="hero" />
                <NavItem label="Features" scroll="features" />
                <NavItem label="How it Works" scroll="how" />
                <NavItem label="Pricing" scroll="pricing" />
                <NavItem label="About" scroll="about" />
              </nav>
            </header>

            {/* HERO TEXT */}
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Better Expense Control
              <span className="block text-[#f7926d] drop-shadow-lg">
                Made Simple.
              </span>
            </h1>

            <p className="text-gray-300 max-w-md mb-8">
              Manage expenses, track analytics, and stay financially organized —
              all inside one modern dashboard.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="px-6 py-3 bg-[#f7926d] text-black font-semibold rounded-lg shadow hover:bg-[#ffae88] transition-transform hover:scale-105"
              >
                View Demo
              </button>

              <span
                data-scroll="features"
                className="px-6 py-3 border border-gray-400 text-gray-200 rounded-lg hover:bg-white hover:text-black transition-transform hover:scale-105 cursor-pointer"
              >
                Explore
              </span>
            </div>
          </div>

          {/* RIGHT SIDE — Fake Dashboard Preview */}
          <div className="flex-1 hidden lg:flex items-center justify-center">
            <div className="w-96 h-64 p-4 rounded-2xl shadow-2xl bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-white/10 flex flex-col gap-4">

              {/* Fake Spending Card */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="text-gray-300 text-sm">Total Spending</div>
                <div className="text-[#f7926d] font-bold">₹12,540</div>
              </div>

              {/* Fake Bar Chart */}
              <div className="flex items-end gap-2 h-24 px-3">
                <div className="w-3 bg-[#f7926d] h-[30%] rounded-md"></div>
                <div className="w-3 bg-[#f7926d] h-[45%] rounded-md"></div>
                <div className="w-3 bg-[#f7926d] h-[20%] rounded-md"></div>
                <div className="w-3 bg-[#f7926d] h-[60%] rounded-md"></div>
                <div className="w-3 bg-[#f7926d] h-[80%] rounded-md"></div>
              </div>

              <div className="flex justify-between text-[10px] text-gray-400 px-2">
                <span>Aug</span>
                <span>Sep</span>
                <span>Oct</span>
                <span>Nov</span>
                <span>Dec</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- FEATURES SECTION --- */}
      <Section title="Features" id="features">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Feature emoji="🤖" title="AI Smart Suggestions" desc="Automatically generate realistic family-wise expenses." />
          <Feature emoji="📊" title="Analytics & Charts" desc="Visualize your spending patterns clearly." />
          <Feature emoji="🧾" title="Expense Management" desc="Add, edit, delete, and track every rupee." />
        </div>
      </Section>

      {/* --- HOW IT WORKS SECTION --- */}
      <Section title="How It Works" id="how">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Step 1 */}
          <Step
            number="1"
            title="Add Income & Family Members"
            desc="Tell the app your income and your family’s age group."
          />

          {/* Step 2 */}
          <Step
            number="2"
            title="AI Generates Smart Budget"
            desc="Based on age + income, AI creates a realistic monthly plan."
          />

          {/* Step 3 */}
          <Step
            number="3"
            title="Track & Improve Your Spending"
            desc="Insights & charts help you stay in control."
          />
        </div>
      </Section>

      {/* --- FAKE PIE CHART + LINE GRAPH SECTION --- */}
      <Section title="Visual Insights Preview">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Fake Pie Chart */}
          <div className="bg-[#121212] rounded-2xl p-6 border border-white/10 shadow-xl">
            <h3 className="text-white text-lg mb-4 font-semibold">Expense Breakdown (Preview)</h3>
            <div className="flex justify-center">
              <div className="w-48 h-48 rounded-full border-[10px] border-[#f7926d] border-t-transparent animate-spin-slow"></div>
            </div>
          </div>

          {/* Fake Line Graph */}
          <div className="bg-[#121212] rounded-2xl p-6 border border-white/10 shadow-xl">
            <h3 className="text-white text-lg mb-4 font-semibold">Spending Trend (Preview)</h3>

            <div className="flex items-end gap-3 h-40">
              <div className="h-[20%] w-full bg-[#f7926d] rounded-md"></div>
              <div className="h-[40%] w-full bg-[#f7926d] rounded-md"></div>
              <div className="h-[60%] w-full bg-[#f7926d] rounded-md"></div>
              <div className="h-[50%] w-full bg-[#f7926d] rounded-md"></div>
              <div className="h-[70%] w-full bg-[#f7926d] rounded-md"></div>
            </div>
          </div>

        </div>
      </Section>

      {/* --- TESTIMONIALS SECTION --- */}
      <Section title="Testimonials">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Testimonial name="Rohan Sharma" msg="AI suggestions are surprisingly accurate. Saved me from overspending every month!" />
          <Testimonial name="Priya Kumari" msg="The charts and layout are clean. Helps me track expenses without confusion." />
          <Testimonial name="Amit Verma" msg="Perfect for families. Age-based AI budgeting is a genius feature!" />
        </div>
      </Section>

      {/* --- PRICING SECTION --- */}
      <Section title="Pricing" id="pricing">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PriceCard title="Free" price="₹0" items={["LocalStorage", "Charts", "AI Basic Plan"]} />
          <PriceCard title="Pro" price="₹499/year" highlight items={["Priority Support", "CSV Export", "Advanced Insights"]} />
          <PriceCard title="Team" price="Custom" items={["Multi-User", "Cloud Sync", "Custom Reports"]} />
        </div>
      </Section>

      {/* --- ABOUT --- */}
      <Section title="About" id="about">
        <p className="bg-[#121212]/60 p-6 rounded-xl border border-white/10 text-gray-200 hover:bg-[#121212]/70 transition">
          Family Expense Tracker is built for modern families who want financial clarity, 
          smart AI-powered budgeting, and clean visual analytics — all in one dashboard.
        </p>
      </Section>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-6 py-10 text-gray-300 border-t border-white/20 mt-10">
        <div className="flex flex-col md:flex-row justify-between">
          <span>© {new Date().getFullYear()} TrackEasy</span>

          <div className="flex gap-6 mt-4 md:mt-0">
            <FooterLink label="Features" scroll="features" />
            <FooterLink label="Pricing" scroll="pricing" />
            <FooterLink label="About" scroll="about" />
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------- SMALL COMPONENTS ------------------- */

function NavItem({ label, scroll }) {
  return (
    <span
      data-scroll={scroll}
      className="hover:text-white transition cursor-pointer relative group"
    >
      {label}
      <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-[2px] bg-[#f7926d] transition-all"></span>
    </span>
  );
}

function Section({ title, id, children }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-16 fade-in">
      <h2 className="text-3xl font-bold text-white mb-8">{title}</h2>
      {children}
    </section>
  );
}

function Feature({ emoji, title, desc }) {
  return (
    <div className="p-6 rounded-xl bg-[#121212]/40 border border-white/10 text-white hover:bg-[#1a1a1a] transition-all hover:scale-[1.02] shadow-lg">
      <div className="text-4xl mb-2">{emoji}</div>
      <h3 className="font-semibold text-xl">{title}</h3>
      <p className="text-gray-300 mt-1 text-sm">{desc}</p>
    </div>
  );
}

function Step({ number, title, desc }) {
  return (
    <div className="p-6 rounded-xl bg-[#121212]/40 border border-white/10 text-white shadow-lg">
      <div className="text-4xl font-bold text-[#f7926d] mb-3">{number}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-300 text-sm mt-1">{desc}</p>
    </div>
  );
}

function Testimonial({ name, msg }) {
  return (
    <div className="p-6 bg-[#121212]/40 border border-white/10 rounded-xl shadow-lg hover:scale-[1.02] transition">
      <p className="text-gray-200 italic mb-3">“{msg}”</p>
      <div className="text-[#f7926d] font-semibold">— {name}</div>
    </div>
  );
}

function PriceCard({ title, price, items, highlight }) {
  return (
    <div
      className={`p-6 rounded-xl shadow-xl border ${
        highlight
          ? "bg-white text-black border-white/40"
          : "bg-[#121212]/50 text-white border-white/10"
      } transition hover:scale-[1.02]`}
    >
      <h3 className="text-xl font-bold mb-1">{title}</h3>
      <p className="text-3xl font-extrabold mb-4">{price}</p>

      <ul className="space-y-2 text-sm">
        {items.map((i, idx) => (
          <li key={idx}>• {i}</li>
        ))}
      </ul>

      <button
        className={`w-full py-2 rounded-lg mt-5 ${
          highlight ? "bg-black text-white" : "bg-[#f7926d] text-black"
        }`}
      >
        Choose
      </button>
    </div>
  );
}

function FooterLink({ label, scroll }) {
  return (
    <span
      data-scroll={scroll}
      className="cursor-pointer hover:underline hover:text-white transition"
    >
      {label}
    </span>
  );
}
