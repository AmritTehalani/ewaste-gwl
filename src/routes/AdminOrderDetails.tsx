import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  doc,
  getDoc,
  collection,
  getDocs,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

type Item = {
  category: string;
  condition: string;
  unitType: "piece" | "kg";
  quantity?: number;
  weightKg?: number;
  notes?: string;
};

type Order = {
  userId: string;
  city: string;
  status: string;
  pickupDate: string;
  pickupAddress: string;
  estimatedMin: number;
  estimatedMax: number;
  finalPrice?: number;
  adminNotes?: string;
  imageUrls?: string[];
  imagesExpected?: boolean; // ✅ ADDED
};

export default function AdminOrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [finalPrice, setFinalPrice] = useState<number | "">("");
  const [adminNotes, setAdminNotes] = useState("");
  const [savingPrice, setSavingPrice] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;

      try {
        const orderSnap = await getDoc(doc(db, "orders", orderId));
        if (!orderSnap.exists()) {
          alert("Order not found");
          navigate("/admin");
          return;
        }

        const orderData = orderSnap.data() as Order;
        setOrder(orderData);
        setFinalPrice(orderData.finalPrice ?? "");
        setAdminNotes(orderData.adminNotes ?? "");

        const itemsSnap = await getDocs(
          collection(db, "orders", orderId, "items")
        );
        setItems(itemsSnap.docs.map((d) => d.data() as Item));
      } catch (err) {
        console.error(err);
        alert("Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, navigate]);

  // 🔁 STATUS UPDATE
  const updateStatus = async (newStatus: string) => {
    if (!orderId || !order) return;

    setUpdatingStatus(true);
    try {
      await updateDoc(doc(db, "orders", orderId), {
        status: newStatus,
      });

      setOrder({ ...order, status: newStatus });
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  // 💰 SAVE FINAL PRICE
  const saveFinalPrice = async () => {
    if (!orderId || finalPrice === "") {
      alert("Enter final price");
      return;
    }

    setSavingPrice(true);
    try {
      await updateDoc(doc(db, "orders", orderId), {
        finalPrice: Number(finalPrice),
        adminNotes,
        status: "Completed",
        pricedAt: serverTimestamp(),
      });

      alert("Final price saved & order completed");

      setOrder((prev) =>
        prev
          ? {
              ...prev,
              finalPrice: Number(finalPrice),
              adminNotes,
              status: "Completed",
            }
          : prev
      );
    } catch (err) {
      console.error(err);
      alert("Failed to save final price");
    } finally {
      setSavingPrice(false);
    }
  };

  if (loading) return <p className="p-6">Loading order…</p>;
  if (!order) return null;

  const priceLocked = order.status === "Completed";
  const showImageWarning =
    order.imagesExpected === true &&
    (!order.imageUrls || order.imageUrls.length === 0);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <button
        onClick={() => navigate("/admin")}
        className="text-blue-600 underline"
      >
        ← Back to Admin
      </button>

      <h1 className="text-2xl font-bold">Order Details</h1>

      {/* ⚠️ IMAGE WARNING */}
      {showImageWarning && (
        <div className="border border-yellow-400 bg-yellow-50 text-yellow-800 p-4 rounded">
          ⚠️ Images were selected by the user but were not uploaded successfully.
        </div>
      )}

      {/* 📸 ORDER IMAGES (TOP PRIORITY) */}
      {order.imageUrls && order.imageUrls.length > 0 && (
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-3">Order Images</h3>
          <div className="flex gap-4 flex-wrap">
            {order.imageUrls.map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={url}
                  alt={`Order image ${i + 1}`}
                  className="w-32 h-32 object-cover rounded border hover:scale-105 transition"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* STATUS */}
      <div className="border rounded p-4 space-y-3">
        <div className="flex items-center gap-3">
          <b>Status:</b>
          <select
            value={order.status}
            disabled={updatingStatus}
            onChange={(e) => updateStatus(e.target.value)}
            className="border rounded px-2 py-1"
          >
            <option value="Pending">Pending</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Picked">Picked</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <p>
          <b>Estimated:</b> ₹{order.estimatedMin} – ₹{order.estimatedMax}
        </p>

        {order.finalPrice && (
          <p className="font-semibold text-green-600">
            Final Price: ₹{order.finalPrice}
          </p>
        )}
      </div>

      {/* PICKUP */}
      <div className="border rounded p-4">
        <p><b>Pickup Date:</b> {order.pickupDate}</p>
        <p><b>Address:</b> {order.pickupAddress}</p>
      </div>

      {/* ITEMS */}
      <div className="border rounded p-4 space-y-3">
        <h3 className="font-semibold">Items</h3>

        {items.map((item, i) => (
          <div key={i} className="border rounded p-3 bg-gray-50">
            <p><b>Category:</b> {item.category}</p>
            <p><b>Condition:</b> {item.condition}</p>
            {item.unitType === "piece" && <p>Qty: {item.quantity}</p>}
            {item.unitType === "kg" && <p>Weight: {item.weightKg} kg</p>}
            {item.notes && <p>Notes: {item.notes}</p>}
          </div>
        ))}
      </div>

      {/* FINAL PRICE */}
      <div className="border rounded p-4 space-y-3">
        <h3 className="font-semibold">Final Pricing</h3>

        <input
          type="number"
          disabled={priceLocked}
          placeholder="Final price (₹)"
          value={finalPrice}
          onChange={(e) =>
            setFinalPrice(
              e.target.value === "" ? "" : Number(e.target.value)
            )
          }
          className="w-full border rounded p-2"
        />

        <textarea
          disabled={priceLocked}
          placeholder="Admin notes / inspection details"
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          className="w-full border rounded p-2"
        />

        {!priceLocked ? (
          <button
            onClick={saveFinalPrice}
            disabled={savingPrice}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            {savingPrice ? "Saving…" : "Save Final Price & Complete"}
          </button>
        ) : (
          <p className="text-sm text-gray-600">
            Final price locked (order completed)
          </p>
        )}
      </div>
    </div>
  );
}
