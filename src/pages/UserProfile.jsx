// client/src/pages/UserProfile.jsx
import { useState } from "react";
import ThemeShell from "../components/layout/ThemeShell";

export default function UserProfile() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [artworks, setArtworks] = useState([]);

  const handleAddArtwork = (e) => {
    e.preventDefault();
    if (!title.trim() || !price) return;
    setArtworks((prev) => [...prev, { id: Date.now(), title, price }]);
    setTitle("");
    setPrice("");
    setShowForm(false);
  };

  return (
    <ThemeShell variant="dark" title="User Profile">
      <section className="py-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-coco-accent">User Profile</h1>
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="px-4 py-2 rounded bg-coco-accent text-coco-bg font-semibold"
          >
            + Add Artwork
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleAddArtwork}
            className="max-w-md p-4 rounded bg-coco-card border border-coco-fg/15 space-y-3"
          >
            <input
              type="text"
              placeholder="Artwork Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded px-3 py-2 bg-coco-bg text-coco-fg border border-coco-fg/20"
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded px-3 py-2 bg-coco-bg text-coco-fg border border-coco-fg/20"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded bg-coco-accent text-coco-bg font-semibold"
            >
              Save Artwork
            </button>
          </form>
        )}

        <div className="space-y-2">
          {artworks.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded bg-coco-card border border-coco-fg/15 flex justify-between"
            >
              <span>{item.title}</span>
              <span className="text-coco-accent">${item.price}</span>
            </div>
          ))}
        </div>
      </section>
    </ThemeShell>
  );
}
