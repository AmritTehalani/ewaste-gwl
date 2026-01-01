import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";

type Order = {
  id: string;
  status: string;
  estimatedMin: number;
  estimatedMax: number;
  pickupDate: string; // YYYY-MM-DD
  city: string;
  createdAt: any;
  imageUrls?: string[]; // ✅ ADDED (safe & optional)
};

export default function Admin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔍 FILTERS
  const [statusFilter, setStatusFilter] = useState<"All" | string>("All");
  const [dateFilter, setDateFilter] = useState<"All" | "Today" | "Custom">("All");
  const [customDate, setCustomDate] = useState<string>("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, "orders"),
          orderBy("createdAt", "desc")
        );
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
  }, []);

  // 🔍 APPLY FILTERS
  const filteredOrders = orders.filter((order) => {
    if (statusFilter !== "All" && order.status !== statusFilter) {
      return false;
    }

    if (dateFilter === "Today") {
      const today = new Date().toISOString().split("T")[0];
      return order.pickupDate === today;
    }

    if (dateFilter === "Custom") {
      if (!customDate) return true;
      return order.pickupDate === customDate;
    }

    return true;
  });

  if (loading) return <p className="p-6">Loading admin dashboard…</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      {/* FILTER BAR */}
      <div className="flex flex-wrap gap-4 items-end border p-4 rounded">
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded px-2 py-1"
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Picked">Picked</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Pickup Date</label>
          <select
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value as any);
              setCustomDate("");
            }}
            className="border rounded px-2 py-1"
          >
            <option value="All">All</option>
            <option value="Today">Today</option>
            <option value="Custom">Custom</option>
          </select>
        </div>

        {dateFilter === "Custom" && (
          <div>
            <label className="block text-sm font-medium">Select Date</label>
            <input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="border rounded px-2 py-1"
            />
          </div>
        )}

        <div className="ml-auto text-sm text-gray-600">
          Showing {filteredOrders.length} of {orders.length} orders
          {dateFilter === "Today" && " (Today)"}
          {dateFilter === "Custom" && customDate && ` (${customDate})`}
        </div>
      </div>

      {/* ORDERS LIST */}
      {filteredOrders.length === 0 && (
        <p className="text-gray-600">No orders match filters.</p>
      )}

      {filteredOrders.map((o) => (
        <div
          key={o.id}
          className="border rounded-lg p-4 flex justify-between items-center"
        >
          <div className="space-y-1">
            <p className="font-medium">
              Order ID:{" "}
              <span className="text-gray-600">{o.id.slice(0, 8)}…</span>
            </p>

            <p>
              Status:{" "}
              <span className="font-semibold text-blue-600">{o.status}</span>
            </p>

            <p>
              Estimate: ₹{o.estimatedMin} – ₹{o.estimatedMax}
            </p>

            <p>Pickup Date: {o.pickupDate}</p>
            <p>City: {o.city}</p>

            {/* 📷 IMAGE COUNT (NEW, SAFE) */}
            {o.imageUrls && o.imageUrls.length > 0 && (
              <p className="text-sm text-green-700 font-medium">
                📷 {o.imageUrls.length} Image
                {o.imageUrls.length > 1 ? "s" : ""}
              </p>
            )}
          </div>

          <button
            onClick={() => navigate(`/admin/order/${o.id}`)}
            className="px-4 py-2 border rounded hover:bg-gray-50"
          >
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}
