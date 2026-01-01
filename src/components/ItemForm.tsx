// src/components/ItemForm.tsx
import { useState } from "react";
import { db, auth, storage } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";

export default function ItemForm() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [condition, setCondition] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!category || !brand || !model || !condition) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      const user = auth.currentUser;
      if (!user) {
        alert("Please login again");
        return;
      }

      let imageUrl = "";
      if (file) {
        const fileRef = ref(storage, `items/${user.uid}/${Date.now()}-${file.name}`);
        await uploadBytes(fileRef, file);
        imageUrl = await getDownloadURL(fileRef);
      }

      const docRef = await addDoc(collection(db, "orders"), {
        userId: user.uid,
        category,
        brand,
        model,
        condition,
        imageUrl,
        city: "Gwalior",
        status: "Pending",
        createdAt: serverTimestamp(),
      });

navigate(`/sell/schedule?orderId=${docRef.id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to submit order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* CATEGORY */}
      <div>
        <label className="block text-sm font-medium mb-1">Category *</label>
        <select
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select category</option>
          <option>Mobile</option>
          <option>Laptop</option>
          <option>Desktop</option>
          <option>Fridge</option>
          <option>AC</option>
          <option>Other</option>
        </select>
      </div>

      {/* BRAND */}
      <div>
        <label className="block text-sm font-medium mb-1">Brand *</label>
        <input
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="e.g. Samsung, Dell"
        />
      </div>

      {/* MODEL */}
      <div>
        <label className="block text-sm font-medium mb-1">Model *</label>
        <input
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder="Model number / name"
        />
      </div>

      {/* CONDITION */}
      <div>
        <label className="block text-sm font-medium mb-1">Condition *</label>
        <input
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="Working / Broken / Scrap"
        />
      </div>

      {/* IMAGE */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Upload Image (optional)
        </label>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="block w-full text-sm"
        />
      </div>

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Saving..." : "Continue"}
      </button>
    </form>
  );
}
