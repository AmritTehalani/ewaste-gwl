// src/routes/Dashboard.tsx
import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

type Order = {
  id: string;
  status: string;
  estimatedMin: number;
  estimatedMax: number;
  pickupDate: string;
};

auth.onAuthStateChanged((u) => {
  console.log("AUTH UID:", u?.uid);
  console.log("AUTH EMAIL:", u?.email);
  console.log("AUTH PHONE:", u?.phoneNumber);
});

export default function Dashboard() {
  const navigate = useNavigate();

  // 🔑 CHANGED: track auth user safely
  const [user, setUser] = useState<any>(null);

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔽 STATUS FILTER (UNCHANGED)
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Pending" | "Scheduled" | "Picked" | "Completed"
  >("All");

  // 🔐 NEW: wait for Firebase auth to be ready
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      if (!u) {
        navigate("/login");
        return;
      }
      setUser(u);
    });

    return () => unsub();
  }, [navigate]);

  // 📦 FETCH ORDERS (LOGIC UNCHANGED)
  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );
console.log("QUERY USER UID:", user.uid);
console.log("QUERY FILTER: where userId ==", user.uid);
console.log("QUERY ORDER BY: createdAt desc");

        const snap = await getDocs(q);

        const list: Order[] = snap.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Order, "id">),
        }));

        setOrders(list);
      } catch (err) {
        console.error(err);
        alert("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  // 🔍 APPLY STATUS FILTER (UNCHANGED)
  const filteredOrders = orders.filter((order) => {
    if (statusFilter === "All") return true;
    return order.status === statusFilter;
  });

  if (loading) return <p style={{ padding: 20 }}>Loading my orders…</p>;

  // 🎨 STATUS COLOR (UNCHANGED)
  const statusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "#facc15";
      case "Scheduled":
        return "#3b82f6";
      case "Picked":
        return "#a855f7";
      case "Completed":
        return "#16a34a";
      default:
        return "#6b7280";
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 24, marginBottom: 12 }}>My Orders</h1>

      {/* FILTER BAR */}
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        <label style={{ fontWeight: 500 }}>Filter by status:</label>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as typeof statusFilter)
          }
          style={{
            padding: "6px 10px",
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Picked">Picked</option>
          <option value="Completed">Completed</option>
        </select>

        <span style={{ color: "#6b7280", fontSize: 14 }}>
          Showing {filteredOrders.length} of {orders.length}
        </span>
      </div>

      {/* NO ORDERS */}
      {filteredOrders.length === 0 && (
        <p style={{ color: "#6b7280" }}>No orders match this filter.</p>
      )}

      {/* ORDERS LIST */}
      {filteredOrders.map((o) => (
        <div
          key={o.id}
          style={{
            border: "1px solid #e5e7eb",
            padding: 16,
            marginBottom: 12,
            borderRadius: 8,
          }}
        >
          <p>
            <b>Status:</b>{" "}
            <span
              style={{
                color: "#fff",
                background: statusColor(o.status),
                padding: "2px 8px",
                borderRadius: 6,
                fontSize: 13,
              }}
            >
              {o.status}
            </span>
          </p>

          <p>
            <b>Estimate:</b> ₹{o.estimatedMin} – ₹{o.estimatedMax}
          </p>

          <p>
            <b>Pickup Date:</b> {o.pickupDate}
          </p>

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button
              onClick={() => navigate(`/order/${o.id}`)}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                border: "1px solid #ccc",
                cursor: "pointer",
              }}
            >
              View Details
            </button>

            <a
              href="tel:+919516907440"
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                background: "#16a34a",
                color: "#fff",
                textDecoration: "none",
                fontSize: 14,
              }}
            >
              Call Support
            </a>

            <a
              href={`https://wa.me/919516907440?text=Hi,%20I%20need%20help%20with%20order%20${o.id}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                background: "#22c55e",
                color: "#fff",
                textDecoration: "none",
                fontSize: 14,
              }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
