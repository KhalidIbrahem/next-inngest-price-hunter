"use client";

import { useState } from "react";

export default function Dashboard() {
  const [loading, setLoading] = useState<string | null>(null);


  const triggerEvent = async (id: string, eventName: string, data: any) => {
    setLoading(id);
    try {
      await fetch("/api/trigger", {
        method: "POST",
        body: JSON.stringify({ eventName, data }),
      });
      alert(`Event '${eventName}' sent! Check your Inngest Dashboard.`);
    } catch (e) {
      console.error(e);
      alert("Failed to send event");
    } finally {
      setLoading(null);
    }
  };

  // Special function for the Price Hunter to ask for user input
  const handlePriceHunt = () => {
    const product = prompt("What product do you want to find the cheapest price for?", "iPhone 15 Pro");
    if (!product) return; // Stop if user clicked cancel

    triggerEvent("price", "agent/price-hunt", { product });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Inngest AI Control Center
          </h1>
          <p className="text-gray-400">
            Trigger background events without blocking your UI
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Simple Flow */}
          <Card
            title="👋 Simple Greeter"
            description="A basic 'Hello World' function with a small sleep delay."
            icon="⚡"
            isLoading={loading === "greet"}
            onClick={() =>
              triggerEvent("greet", "test/hello.world", { name: "User" })
            }
          />

          {/* Card 2: AI Workflow */}
          <Card
            title="🤖 AI Agent Workflow"
            description="Triggers a multi-step flow: Search → Analyze → Delay → Save DB."
            icon="🧠"
            isLoading={loading === "ai"}
            onClick={() =>
              triggerEvent("ai", "ai/start.job", { query: "Next.js 14" })
            }
          />

          {/* Card 3: Error Handling */}
          <Card
            title="💥 Risky Operation"
            description="Simulates an API failure to demonstrate Inngest's Auto-Retry."
            icon="🔁"
            isLoading={loading === "risk"}
            onClick={() => triggerEvent("risk", "test/risky.task", {})}
          />

          {/* 👇 THIS IS THE NEW CARD WE ADDED 👇 */}
          <Card
            title="💰 Price Hunter"
            description="Agents search the web in parallel to find the best deal."
            icon="🛍️"
            isLoading={loading === "price"}
            onClick={handlePriceHunt} 
          />
          {/* 👆 ---------------------------- 👆 */}

          {/* Card 5: Info Card */}
          <div className="md:col-span-2 p-6 rounded-2xl border border-gray-800 bg-gray-900/50 flex flex-col justify-center items-center text-center space-y-4">
            <div className="text-4xl">👀</div>
            <div>
              <h3 className="text-xl font-bold text-white">View Progress</h3>
              <p className="text-sm text-gray-400 mt-2">
                Open the Local Dashboard to see these functions execute in real-time.
              </p>
            </div>
            <a
              href="http://localhost:8288"
              target="_blank"
              className="text-blue-400 hover:text-blue-300 underline underline-offset-4"
            >
              Open localhost:8288 &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


function Card({
  title,
  description,
  icon,
  onClick,
  isLoading,
}: {
  title: string;
  description: string;
  icon: string;
  onClick: () => void;
  isLoading: boolean;
}) {
  return (
    <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900 hover:bg-gray-800/80 transition-all duration-200 flex flex-col justify-between space-y-4 shadow-xl">
      <div className="space-y-2">
        <div className="text-4xl mb-2">{icon}</div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      </div>
      <button
        onClick={onClick}
        disabled={isLoading}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-all transform active:scale-95 ${
          isLoading
            ? "bg-gray-700 text-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20"
        }`}
      >
        {isLoading ? "Sending Event..." : "Trigger Event"}
      </button>
    </div>
  );
}