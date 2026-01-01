// src/components/Header.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function Header() {
  const navigate = useNavigate();

  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);

      if (u) {
        const adminRef = doc(db, "admins", u.uid);
        const adminSnap = await getDoc(adminRef);
        setIsAdmin(adminSnap.exists());
      } else {
        setIsAdmin(false);
      }
    });

    return () => unsub();
  }, []);

  const handleSellClick = () => {
    if (user) {
      navigate("/sell");
    } else {
      navigate("/auth");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 text-white">

        {/* TOP ROW */}
        <div className="flex justify-between items-center">
          {/* LOGO */}
          <div
            className="cursor-pointer"
            onClick={() => navigate("/")}
          >
            <h1 className="text-xl font-bold">E-Waste Gwalior</h1>
            <p className="text-xs text-slate-400">
              Responsible Recycling
            </p>
          </div>

          {/* PARTNER CTA */}
          <button
            onClick={() => navigate("/partner")}
            className="bg-yellow-500 text-black px-4 py-1.5 rounded font-medium hover:bg-yellow-400"
          >
            Partner With Us
          </button>
        </div>

        {/* NAV ROW */}
        <nav className="mt-4 flex flex-wrap gap-6 text-sm font-medium items-center">
          <button onClick={() => navigate("/")}>Home</button>

          <button onClick={handleSellClick}>
            Sell E-Waste
          </button>

          {user && (
            <button onClick={() => navigate("/dashboard")}>
              Dashboard
            </button>
          )}

          <button onClick={() => navigate("/contact")}>
            Contact Us
          </button>

          {isAdmin && (
            <button
              onClick={() => navigate("/admin")}
              className="text-yellow-400"
            >
              Admin
            </button>
          )}

          <div className="ml-auto">
            {!user ? (
              <button
                onClick={() => navigate("/auth")}
                className="bg-green-600 px-4 py-1.5 rounded hover:bg-green-700"
              >
                Sign In
              </button>
            ) : (
              <button
                onClick={handleLogout}
                className="border border-slate-600 px-4 py-1.5 rounded hover:bg-slate-800"
              >
                Sign Out
              </button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
