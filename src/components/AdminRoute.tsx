import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function AdminRoute({ children }: Props) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      const adminRef = doc(db, "admins", user.uid);
      const adminSnap = await getDoc(adminRef);

      setIsAdmin(adminSnap.exists());
      setLoading(false);
    });

    return () => unsub();
  }, []);

  if (loading) return <p style={{ padding: 40 }}>Checking admin access…</p>;
if (!isAdmin) {
  alert("You are NOT admin");
  return <Navigate to="/dashboard" replace />;
}

  return <>{children}</>;
}
