"use client";

import { useState } from "react";

const QUARTERS = ["Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025", "Q1 2026", "Q2 2026"];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-violet-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [productName, setProductName] = useState("");
  const [currentQuarter, setCurrentQuarter] = useState(QUARTERS[0]);
  const [plannedFeatures, setPlannedFeatures] = useState("");
  const [strategicThemes, setStrategicThemes] = useState("");
  const [customerRequests, setCustomerRequests] = useState("");
  const [techConstraints, setTechConstraints] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!productName.trim()) { setError("Please enter your product name."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, currentQuarter, plannedFeatures, strategicThemes, customerRequests, techConstraints }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">🗺️</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Roadmap Presentation Generator</h1>
            <p className="text-xs text-slate-400">Quarterly roadmaps · Stakeholder presentations · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Present Your Roadmap with Confidence 🗺️</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate professional quarterly product roadmap presentations with timeline visualizations and talking points.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🏷️ Product Name *</label>
              <input value={productName} onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Acme Analytics Platform"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">📅 Current Quarter</label>
              <select value={currentQuarter} onChange={(e) => setCurrentQuarter(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-400">
                {QUARTERS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">🚀 Planned Features (by quarter)</label>
            <textarea value={plannedFeatures} onChange={(e) => setPlannedFeatures(e.target.value)} rows={3}
              placeholder="e.g. Q1: User dashboard redesign, Q2: API v2, Q3: Mobile app..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none" />
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">🎯 Strategic Themes</label>
            <input value={strategicThemes} onChange={(e) => setStrategicThemes(e.target.value)}
              placeholder="e.g. Scale, Reliability, User Experience"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">💬 Top Customer Requests</label>
              <input value={customerRequests} onChange={(e) => setCustomerRequests(e.target.value)}
                placeholder="e.g. Dark mode, API access, SSO"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">⚠️ Technical Constraints</label>
              <input value={techConstraints} onChange={(e) => setTechConstraints(e.target.value)}
                placeholder="e.g. Legacy system migration needed"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400" />
            </div>
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating roadmap presentation...</> : <><span>🗺️</span> Generate Roadmap Presentation</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-violet-500/10 border-b border-violet-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🗺️</span>
                <p className="text-violet-300 font-bold text-sm">Product Roadmap Presentation</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Roadmap Presentation Generator · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
