import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import {
  doc,
  getDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import { auth, db } from "../firebase";

type Item = {
  category: string;
  condition: string;
  unitType: "piece" | "kg";
  quantity?: number;
  weightKg?: number;
};

type Order = {
  userId: string;
  city: string;
  estimatedMin: number;
  estimatedMax: number;
  pickupDate: string;
  pickupAddress: string;
  status: string;
  finalPrice?: number;
  adminNotes?: string;
};

export default function OrderSummary() {
  const { orderId } = useParams();
  const user = auth.currentUser;

  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!orderId || !user) return;

      try {
        // 1️⃣ Fetch order
        const orderRef = doc(db, "orders", orderId);
        const orderSnap = await getDoc(orderRef);

        if (!orderSnap.exists()) {
          setLoading(false);
          return;
        }

        const orderData = orderSnap.data() as Order;

        // 🔐 Ownership check
        if (orderData.userId !== user.uid) {
          setLoading(false);
          return;
        }

        setOrder(orderData);

        // 2️⃣ Fetch items
        const itemsSnap = await getDocs(
          collection(db, "orders", orderId, "items")
        );

        setItems(itemsSnap.docs.map((d) => d.data() as Item));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [orderId, user]);

  if (!user) return <Navigate to="/auth" replace />;
  if (loading) return <p className="p-6">Loading order…</p>;
  if (!order) return <p className="p-6">Order not found.</p>;

  const isCompleted = order.status === "Completed";

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">
        Order Summary
      </h1>

      {/* STATUS */}
      <div className="border rounded p-4">
        <p>
          <b>Status:</b>{" "}
          <span className="font-medium">{order.status}</span>
        </p>
      </div>

      {/* PRICE */}
      <div className="border rounded p-4 bg-gray-50 space-y-1">
        <p className="text-lg font-semibold">
          Estimated value: ₹{order.estimatedMin} – ₹{order.estimatedMax}
        </p>

        {order.finalPrice ? (
          <p className="text-green-600 font-semibold text-lg">
            Final Price: ₹{order.finalPrice}
          </p>
        ) : (
          <p className="text-sm text-gray-600">
            Final value will be confirmed after inspection.
          </p>
        )}
      </div>

      {/* ADMIN NOTES */}
      {order.adminNotes && (
        <div className="border rounded p-4 bg-yellow-50">
          <h3 className="font-semibold mb-1">Inspection Notes</h3>
          <p className="text-sm text-gray-700">{order.adminNotes}</p>
        </div>
      )}

      {/* PAYMENT MESSAGE */}
      {isCompleted && (
        <div className="border rounded p-4 bg-green-50">
          <p className="font-medium text-green-700">
            Payment will be made at the time of pickup.
          </p>
        </div>
      )}

      {/* ITEMS */}
      <div className="border rounded p-4 space-y-2">
        <h3 className="font-semibold">Items</h3>
        {items.map((item, i) => (
          <p key={i}>
            • {item.category} ({item.condition}) —{" "}
            {item.unitType === "piece"
              ? `${item.quantity} pcs`
              : `${item.weightKg} kg`}
          </p>
        ))}
      </div>

      {/* PICKUP */}
      <div className="border rounded p-4 space-y-2">
        <h3 className="font-semibold">Pickup Details</h3>
        <p><b>Date:</b> {order.pickupDate}</p>
        <p><b>Address:</b> {order.pickupAddress}</p>
        <p className="text-sm text-gray-600">
          Pickup window: 8 AM – 7 PM. Our team will call before arrival.
        </p>
      </div>

      {/* HELP */}
      <div className="text-sm text-gray-600 text-center">
        Need changes or help? Please contact us before pickup.
      </div>
    </div>
  );
}
