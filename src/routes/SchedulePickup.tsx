// src/routes/SchedulePickup.tsx
import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { db } from "../firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";

export default function SchedulePickup() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const orderId = params.get("orderId");

  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSchedule = async () => {
    if (!orderId) {
      alert("Order ID missing");
      return;
    }

    if (!date || !address) {
      alert("Please select date and address");
      return;
    }

    setLoading(true);

    try {
      await updateDoc(doc(db, "orders", orderId), {
        pickupDate: date,
        pickupTimeWindow: "08:00 - 19:00",
        pickupAddress: address,
        status: "Scheduled",
        scheduledAt: serverTimestamp(),
      });

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Failed to schedule pickup");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Schedule Pickup</h1>

      <label>Pickup Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br /><br />

      <label>Pickup Address</label>
      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSchedule} disabled={loading}>
        {loading ? "Scheduling..." : "Confirm Pickup"}
      </button>
    </div>
  );
}
