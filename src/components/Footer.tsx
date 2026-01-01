// src/components/Footer.tsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-gradient-to-b from-slate-900 via-slate-950 to-black text-gray-300 overflow-hidden">

      {/* Glow Background Effect */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-bold text-white tracking-wide">
            E-Waste Gwalior
          </h3>

          <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-sm">
            Local e-waste pickup & responsible recycling service in Gwalior.
            Fair pricing, doorstep pickup, and eco-friendly disposal.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            {["f", "X", "in"].map((icon, i) => (
              <span
                key={i}
                className="w-10 h-10 flex items-center justify-center rounded-full 
                bg-white/5 border border-white/10 backdrop-blur
                hover:bg-emerald-500/20 hover:border-emerald-400/40
                hover:scale-110 transition-all duration-300 cursor-pointer"
              >
                <span className="text-sm font-semibold text-white">
                  {icon}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-white font-semibold mb-5 tracking-wide">
            Services
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              "E-Waste Pickup",
              "Scrap Electronics",
              "Mobile & Laptop Recycling",
              "Small Appliance Disposal",
            ].map((item, i) => (
              <li
                key={i}
                className="hover:text-white transition duration-200 cursor-default"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="text-white font-semibold mb-5 tracking-wide">
            Company
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              { name: "Home", to: "/" },
              { name: "Sell E-Waste", to: "/sell" },
              { name: "Dashboard", to: "/dashboard" },
              { name: "Contact Us", to: "/contact" },
            ].map((link, i) => (
              <li key={i}>
                <Link
                  to={link.to}
                  className="relative inline-block hover:text-white transition"
                >
                  <span className="after:absolute after:left-0 after:-bottom-1 
                  after:h-[1px] after:w-0 after:bg-emerald-400 
                  after:transition-all after:duration-300 hover:after:w-full">
                    {link.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* LEGAL */}
        <div>
          <h4 className="text-white font-semibold mb-5 tracking-wide">
            Legal
          </h4>
          <ul className="space-y-3 text-sm">
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map(
              (item, i) => (
                <li
                  key={i}
                  className="hover:text-white transition duration-200 cursor-pointer"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-medium">
            E-Waste Gwalior
          </span>
          . All rights reserved.
        </div>
      </div>
    </footer>
  );
}
