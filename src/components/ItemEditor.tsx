import { useState } from "react";

type Item = {
  category: string;
  condition: "Working" | "Non-working" | "Scrap";
  unitType: "piece" | "kg";
  quantity?: number;
  weightKg?: number;
  images: File[];
  notes?: string;
};

type Props = {
  onAdd: (item: Item) => void;
};

export default function ItemEditor({ onAdd }: Props) {
  const [category, setCategory] = useState("");
  const [condition, setCondition] =
    useState<"Working" | "Non-working" | "Scrap">("Working");
  const [unitType, setUnitType] = useState<"piece" | "kg">("piece");
  const [quantity, setQuantity] = useState(1);
  const [weightKg, setWeightKg] = useState(1);
  const [images, setImages] = useState<File[]>([]);
  const [notes, setNotes] = useState("");

  const handleAdd = () => {
    if (!category) {
      alert("Select category");
      return;
    }

    if (unitType === "piece" && quantity <= 0) {
      alert("Quantity must be at least 1");
      return;
    }

    if (unitType === "kg" && weightKg <= 0) {
      alert("Weight must be greater than 0");
      return;
    }

    onAdd({
      category,
      condition,
      unitType,
      quantity: unitType === "piece" ? quantity : undefined,
      weightKg: unitType === "kg" ? weightKg : undefined,
      images,
      notes: notes || undefined,
    });

    // reset
    setCategory("");
    setCondition("Working");
    setUnitType("piece");
    setQuantity(1);
    setWeightKg(1);
    setImages([]);
    setNotes("");
  };

  // 🔴 REMOVE IMAGE (NEW)
  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4 border p-4 rounded-md">
      <h3 className="font-semibold">Add Item</h3>

      {/* CATEGORY */}
      <div>
        <label>Category *</label>
        <select
          className="w-full p-2 border rounded"
          value={category}
          onChange={(e) => {
            const val = e.target.value;
            setCategory(val);
            setUnitType(val === "Scrap" ? "kg" : "piece");
          }}
        >
          <option value="">Select</option>
          <option>Mobile</option>
          <option>Laptop</option>
          <option>Desktop</option>
          <option>Scrap</option>
          <option>Other</option>
        </select>
      </div>

      {/* CONDITION */}
      <div>
        <label>Condition</label>
        <select
          className="w-full p-2 border rounded"
          value={condition}
          onChange={(e) =>
            setCondition(e.target.value as "Working" | "Non-working" | "Scrap")
          }
        >
          <option>Working</option>
          <option>Non-working</option>
          <option>Scrap</option>
        </select>
      </div>

      {/* QTY / WEIGHT */}
      {unitType === "piece" ? (
        <div>
          <label>Quantity</label>
          <input
            type="number"
            min={1}
            className="w-full p-2 border rounded"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </div>
      ) : (
        <div>
          <label>Weight (kg)</label>
          <input
            type="number"
            min={0.1}
            step={0.1}
            className="w-full p-2 border rounded"
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
          />
        </div>
      )}

      {/* IMAGES */}
      <div>
        <label>Images (optional)</label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) =>
            setImages(e.target.files ? Array.from(e.target.files) : [])
          }
        />

        {/* 🖼 IMAGE PREVIEW (NEW) */}
        {images.length > 0 && (
          <div className="flex gap-3 mt-3 flex-wrap">
            {images.map((file, i) => (
              <div key={i} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  className="w-24 h-24 object-cover rounded border"
                />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* NOTES */}
      <div>
        <label>Notes (optional)</label>
        <input
          className="w-full p-2 border rounded"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Item
      </button>
    </div>
  );
}
