import { useState, useContext, useEffect } from "react";
import {
  createMeme,
  updateMemeWithImageUrl,
} from "../supabase/services/memeService";
import { uploadMemeImage } from "../supabase/services/storageService";
import type { User } from "@supabase/supabase-js";
import AuthContext from "../contexts/AuthContext";
import { useNavigate } from "react-router";

export default function PostMeme() {
  const user = useContext<User | null>(AuthContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [lastDate, setLastDate] = useState(""); // YYYY-MM-DD
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Image preview
  useEffect(() => {
    if (!imageFile) return setPreviewUrl(null);
    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  function getTomorrowDate() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!user?.id) return setError("You must be logged in to post a meme.");
    if (!imageFile) return setError("Please select an image.");
    if (!lastDate) return setError("Please select the last date.");

    const today = new Date().toISOString().split("T")[0];
    if (lastDate <= today) {
      setError("Last date must be at least tomorrow.");
      return;
    }
    try {
      const meme = await createMeme({
        user_id: user.id,
        title,
        description,
        last_date: lastDate, // date only
        meme_url: "",
      });

      const publicUrl = await uploadMemeImage(user.id, imageFile);
      if (!publicUrl) throw new Error("Image upload failed");

      await updateMemeWithImageUrl(meme.id, publicUrl);

      setSuccess("Meme posted successfully 🎉");
      setTitle("");
      setDescription("");
      setLastDate("");
      setImageFile(null);
      setPreviewUrl(null);
      navigate("/dashboard/memes");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to post meme");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold text-center mb-6 bg-linear-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
        Post a Meme Template
      </h1>

      {error && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-red-300 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-emerald-300 text-sm">
          {success}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl bg-zinc-800/60 backdrop-blur border border-zinc-700 p-6"
      >
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1">
            Meme Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter meme title"
            className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-zinc-100 border border-zinc-600 focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1">
            Description
          </label>
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your meme"
            className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-zinc-100 border border-zinc-600 focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 outline-none resize-none"
          />
        </div>

        {/* Last Date */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1">
            Last Date
          </label>
          <input
            type="date"
            required
            value={lastDate}
            min={getTomorrowDate()}
            onChange={(e) => setLastDate(e.target.value)}
            className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-zinc-100 border border-zinc-600 focus:border-fuchsia-500 outline-none"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-2">
            Meme Image
          </label>
          <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-zinc-600 bg-zinc-900 p-4 text-zinc-400 hover:border-fuchsia-500 transition">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-fuchsia-500 file:px-4 file:py-2 file:text-zinc-950 file:font-semibold hover:file:bg-fuchsia-400"
            />
          </div>

          {previewUrl && (
            <div className="mt-4 flex justify-center">
              <img
                src={previewUrl}
                alt="Preview"
                className="h-40 w-40 object-cover rounded-2xl border border-zinc-600 shadow-lg"
              />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl py-3 font-bold text-zinc-900 bg-linear-to-r from-fuchsia-500 to-cyan-400 hover:scale-[1.02] transition disabled:opacity-60"
        >
          {loading ? "Posting..." : "Post Meme 🚀"}
        </button>
      </form>
    </div>
  );
}
