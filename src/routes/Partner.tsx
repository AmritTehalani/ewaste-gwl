// src/routes/Partner.tsx
import { useNavigate } from "react-router-dom";

export default function Partner() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full bg-slate-800 border border-slate-700 rounded-xl p-8 text-center space-y-6">
        {/* TITLE */}
        <h1 className="text-3xl font-bold">Partner With Us</h1>

        {/* STATUS */}
        <div className="inline-block bg-yellow-500/20 text-yellow-400 px-4 py-1 rounded-full text-sm font-medium">
          🚧 Under Development
        </div>

        {/* DESCRIPTION */}
        <p className="text-slate-300">
          We’re building a dedicated partner onboarding system for recyclers,
          pickup agents, and bulk e-waste handlers.
        </p>

        <p className="text-slate-400 text-sm">
          This section will allow verified partners to receive pickup requests,
          manage collections, and track payouts.
        </p>

        {/* CONTACT */}
        <div className="border-t border-slate-700 pt-4 text-sm text-slate-400">
          Interested in partnering with us?
          <br />
          Contact:{" "}
          <span className="text-white font-medium">
            tehalaniamrit@gmail.com
          </span>
        </div>

        {/* ACTION */}
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
