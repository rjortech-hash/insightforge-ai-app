"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyzeText() {
    if (!text.trim()) {
      setResult("Please enter text to analyze.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      const data = await res.json();
      setResult(data.result || data.error);
    } catch {
      setResult("Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen pt-16">
      {/* HERO */}
      <section className="text-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 gradient-text">
            Turn Text Into Instant Business Intelligence
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            InsightForge AI analyzes feedback, reviews, and documents to deliver
            clear summaries and sentiment in seconds.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform">
              Start Free Trial
            </button>
            <button className="border-2 border-purple-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-500/10 transition-all">
              View Pricing
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Why InsightForge AI?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">⚡ Instant Insights</h3>
              <p className="text-gray-300">No more reading walls of text. Get summaries immediately.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">📈 Smarter Decisions</h3>
              <p className="text-gray-300">Understand sentiment and trends before making moves.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🚀 Built to Scale</h3>
              <p className="text-gray-300">From startups to teams, InsightForge grows with you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Simple Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-8 rounded-2xl border border-white/10 text-center">
              <h3 className="text-2xl font-semibold mb-4">Starter</h3>
              <p className="text-5xl font-bold mb-4 gradient-text">$0</p>
              <p className="text-gray-300">5 analyses / day</p>
              <button className="mt-6 w-full bg-white/10 border border-white/20 px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all">
                Get Started
              </button>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-8 rounded-2xl border border-purple-500/50 text-center card-glow">
              <h3 className="text-2xl font-semibold mb-4">Pro</h3>
              <p className="text-5xl font-bold mb-4 gradient-text">$29</p>
              <p className="text-gray-300">Unlimited analyses</p>
              <button className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform">
                Start Pro
              </button>
            </div>
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-8 rounded-2xl border border-white/10 text-center">
              <h3 className="text-2xl font-semibold mb-4">Team</h3>
              <p className="text-5xl font-bold mb-4 gradient-text">$99</p>
              <p className="text-gray-300">Collaboration + API access</p>
              <button className="mt-6 w-full bg-white/10 border border-white/20 px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE DEMO */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Try InsightForge AI
          </h2>

          <textarea
            rows="6"
            placeholder="Paste customer feedback, reviews, or notes here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all resize-none"
          />

          <div className="mt-6 text-center">
            <button
              onClick={analyzeText}
              disabled={loading}
              className="bg-gradient-to-r from-purple-600 to-pink-600 px-12 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? "Analyzing..." : "Analyze Text"}
            </button>
          </div>

          {result && (
            <div className="mt-8 bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 backdrop-blur-sm p-6 rounded-2xl whitespace-pre-wrap message-bubble">
              {result}
            </div>
          )}
        </div>
      </section>

      <footer className="text-center py-12 text-gray-400 border-t border-white/10">
        © 2026 InsightForge AI — Smarter insights. Faster decisions.
      </footer>
    </main>
  );
}
