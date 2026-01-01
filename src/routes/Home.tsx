// src/routes/Home.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

export default function Home() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const [city, setCity] = useState<string>("");

  // load city from localStorage
  useEffect(() => {
    const savedCity = localStorage.getItem("selectedCity");
    if (savedCity) setCity(savedCity);
  }, []);

  // save city to localStorage
  const handleCityChange = (value: string) => {
    setCity(value);
    localStorage.setItem("selectedCity", value);
  };

  // SELL FLOW
  const handleSell = () => {
    if (!city) {
      alert("Please select your city first");
      return;
    }

    if (!user) {
      navigate("/auth");
    } else {
      navigate("/sell");
    }
  };

  return (
    <div className="bg-slate-900 text-white">
      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div>
            <h1 className="text-4xl font-bold leading-tight">
              Sell Your E-Waste <br /> The Smart & Responsible Way
            </h1>

            <p className="mt-4 text-slate-300 max-w-xl">
              Free doorstep pickup, fair pricing, and eco-friendly recycling.
              Currently serving <b>Gwalior</b> and <b>Bhopal</b>.
            </p>

            {/* CITY SELECT */}
            <div className="mt-6 max-w-xs">
              <label className="block text-sm mb-1 text-slate-400">
                Select City
              </label>
              <select
                value={city}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full p-2 rounded bg-slate-800 border border-slate-700"
              >
                <option value="">Choose your city</option>
                <option value="Gwalior">Gwalior</option>
                <option value="Bhopal">Bhopal</option>
              </select>
            </div>

            {/* CTA BUTTONS */}
            <div className="mt-6 flex gap-4">
              {!user && (
                <button
                  onClick={() => navigate("/auth")}
                  className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-medium"
                >
                  Sign in with Phone
                </button>
              )}

              <button
                onClick={handleSell}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium"
              >
                Sell E-Waste
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-400">
              Logged in as:{" "}
              <b>
                {user
                  ? user.phoneNumber || user.uid.slice(0, 6)
                  : "Guest"}
              </b>
            </p>
          </div>

          {/* RIGHT */}
          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">How It Works</h3>
            <ol className="space-y-3 text-slate-300 list-decimal list-inside">
              <li>Select your city</li>
              <li>Login using phone OTP</li>
              <li>Add e-waste item details</li>
              <li>Schedule pickup date</li>
              <li>Get paid after inspection</li>
            </ol>

            <p className="mt-4 text-sm text-slate-400">
              Pickup window: 8 AM – 7 PM
            </p>
          </div>
        </div>
      </section>

      {/* ================= WHY E-WASTE ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Proper E-Waste Disposal Matters
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-slate-300">
          <div className="bg-slate-800 p-6 rounded-xl">
            <h4 className="font-semibold mb-2">Environmental Safety</h4>
            <p>
              Prevents toxic chemicals from polluting soil and water.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h4 className="font-semibold mb-2">Data Security</h4>
            <p>
              Secure handling of storage devices to protect privacy.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h4 className="font-semibold mb-2">Resource Recovery</h4>
            <p>
              Valuable materials are recycled instead of wasted.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-20 text-center bg-slate-800">
        <h2 className="text-3xl font-bold">
          Responsible E-Waste Disposal Starts Here
        </h2>
        <p className="text-slate-300 mt-3">
          Serving homes & businesses in Gwalior and Bhopal
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={handleSell}
            className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-medium"
          >
            Schedule Pickup
          </button>

          <button
            onClick={() => navigate("/contact")}
            className="border border-slate-500 px-8 py-3 rounded-lg font-medium hover:bg-slate-700"
          >
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
}
