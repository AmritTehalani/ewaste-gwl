import { useState, useMemo } from "react";
import {
  addDoc,
  collection,
  serverTimestamp,
  updateDoc,
  doc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";
import { auth, db, storage } from "../firebase";
import ItemEditor from "../components/ItemEditor";

type Item = {
  category: string;
  condition: "Working" | "Non-working" | "Scrap";
  unitType: "piece" | "kg";
  quantity?: number;
  weightKg?: number;
  images: File[];
  notes?: string;
};

/* 🔢 PRICE TABLE */
const PRICE_TABLE: any = {
  Mobile: {
    Working: { min: 300, max: 1500 },
    "Non-working": { min: 100, max: 600 },
    Scrap: { min: 80, max: 200 },
  },
  Laptop: {
    Working: { min: 800, max: 4000 },
    "Non-working": { min: 300, max: 1500 },
    Scrap: { min: 200, max: 500 },
  },
  Desktop: {
    Working: { min: 500, max: 3000 },
    "Non-working": { min: 300, max: 1500 },
    Scrap: { min: 200, max: 600 },
  },
  Scrap: {
    Any: { min: 80, max: 120 },
  },
  Other: {
    Any: { min: 200, max: 1000 },
  },
};

export default function Sell() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const [items, setItems] = useState<Item[]>([]);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const addItem = (item: Item) => {
    setItems((prev) => [...prev, item]);
  };

  /* 🧮 ESTIMATE */
  const estimate = useMemo(() => {
    let min = 0;
    let max = 0;

    items.forEach((item) => {
      if (item.unitType === "piece") {
        const price =
          PRICE_TABLE[item.category]?.[item.condition] ||
          PRICE_TABLE[item.category]?.Any;

        if (!price) return;

        min += price.min * (item.quantity || 1);
        max += price.max * (item.quantity || 1);
      } else {
        const price = PRICE_TABLE[item.category]?.Any;
        if (!price) return;

        min += price.min * (item.weightKg || 0);
        max += price.max * (item.weightKg || 0);
      }
    });

    return {
      min: Math.round(min / 10) * 10,
      max: Math.round(max / 10) * 10,
    };
  }, [items]);

  /* 🚀 SUBMIT ORDER */
  const submitOrder = async () => {
    if (!user) {
      alert("Please login again");
      return;
    }

    if (items.length === 0) {
      alert("Please add at least one item");
      return;
    }

    if (!pickupDate || !pickupAddress) {
      alert("Please select pickup date and address");
      return;
    }

    setLoading(true);

    try {
      // 🔍 Collect images once
      const allImages = items.flatMap((item) => item.images);
      const imagesExpected = allImages.length > 0; // ✅ NEW

      // 1️⃣ Create order FIRST
      const orderRef = await addDoc(collection(db, "orders"), {
        userId: user.uid,
        city: "Gwalior",
        itemCount: items.length,
        estimatedMin: estimate.min,
        estimatedMax: estimate.max,
        pickupDate,
        pickupAddress,
        status: "Pending",
        createdAt: serverTimestamp(),
        imageUrls: [],
        imagesExpected, // ✅ NEW (optional flag)
      });

      // 2️⃣ Upload ALL images (if any)
      const imageUrls: string[] = [];

      for (const file of allImages) {
        const fileRef = ref(
          storage,
          `order-images/${orderRef.id}/${Date.now()}-${file.name}`
        );

        await uploadBytes(fileRef, file);
        const url = await getDownloadURL(fileRef);
        imageUrls.push(url);
      }

      // 3️⃣ Save image URLs in order (if any)
      if (imageUrls.length > 0) {
        await updateDoc(doc(db, "orders", orderRef.id), {
          imageUrls,
        });
      }

      // 4️⃣ Save items
      const itemsCol = collection(db, "orders", orderRef.id, "items");

      for (const item of items) {
        await addDoc(itemsCol, {
          category: item.category,
          condition: item.condition,
          unitType: item.unitType,
          quantity: item.quantity || null,
          weightKg: item.weightKg || null,
          notes: item.notes || null,
          createdAt: serverTimestamp(),
        });
      }

      // 5️⃣ Redirect
      navigate(`/order/${orderRef.id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to submit order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Sell Your E-waste</h1>

      <ItemEditor onAdd={addItem} />

      {items.length > 0 && (
        <div className="border rounded p-4 space-y-2">
          <h3 className="font-semibold">Items added</h3>
          {items.map((item, i) => (
            <p key={i}>
              • {item.category} (
              {item.unitType === "piece"
                ? `${item.quantity} pcs`
                : `${item.weightKg} kg`}
              )
            </p>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="border rounded p-4 bg-gray-50">
          <p className="text-lg font-semibold">
            Estimated value: ₹{estimate.min} – ₹{estimate.max}
          </p>
          <p className="text-sm text-gray-600">
            Final value after inspection • Pickup is free • No obligation to sell
          </p>
        </div>
      )}

      <div className="space-y-3 border rounded p-4">
        <h3 className="font-semibold">Pickup Details</h3>

        <input
          type="date"
          className="w-full p-2 border rounded"
          value={pickupDate}
          onChange={(e) => setPickupDate(e.target.value)}
        />

        <textarea
          className="w-full p-2 border rounded"
          placeholder="Pickup address"
          value={pickupAddress}
          onChange={(e) => setPickupAddress(e.target.value)}
        />
      </div>

      <button
        disabled={loading}
        onClick={submitOrder}
        className="w-full bg-blue-600 text-white py-2 rounded font-medium disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Confirm Pickup"}
      </button>
    </div>
  );
}
