import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getSingleMemeById } from "../supabase/services/memeService";
import type { MemeRowWithSubmissionCount } from "../types/Meme";

import PostSubmission from "../components/PostSubmission";
import MemeSubmissions from "../components/MemeSubmissions";
import WinnerSubmissions from "../components/WinnerSubmissions";
import { downloadMemeImage } from "../supabase/services/storageService";

export default function Meme() {
  const { meme_id } = useParams<{ meme_id: string }>();
  const [meme, setMeme] = useState<MemeRowWithSubmissionCount | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMeme() {
      if (!meme_id) return;

      try {
        const data = await getSingleMemeById(Number(meme_id));
        if (!data) throw new Error("Meme not found");
        setMeme(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch meme.");
      } finally {
        setLoading(false);
      }
    }

    fetchMeme();
  }, [meme_id]);

  if (loading) return <p className="text-center text-zinc-400">Loading...</p>;
  if (error) return <p className="text-center text-pink-400">{error}</p>;
  if (!meme) return null;

  // ✅ Check if meme is active (UTC-safe)
  const active = (() => {
    const todayUtc = new Date().toISOString().split("T")[0];
    return todayUtc < meme.last_date;
  })();

  // ✅ Download handler
  const handleDownload = async () => {
    try {
      const filePath = getFilePathFromPublicUrl(meme.meme_url);
      if (!filePath) throw new Error("Invalid file path");

      const blob = await downloadMemeImage(filePath);
      if (!blob) throw new Error("Download failed");

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${meme.title || "meme"}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Failed to download image");
    }
  };

  // ✅ Helper to extract storage file path from public URL
  function getFilePathFromPublicUrl(publicUrl: string) {
    const marker = "/meme_images/";
    const index = publicUrl.indexOf(marker);
    if (index === -1) return null;
    return publicUrl.substring(index + marker.length);
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      {/* Meme Header */}
      <div className="relative rounded-3xl overflow-hidden">
        <img
          src={meme.meme_url}
          alt={meme.title}
          className="w-full max-h-125 object-cover"
        />

        <span
          className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full ${
            active ? "bg-lime-500 text-zinc-950" : "bg-pink-500 text-zinc-950"
          }`}
        >
          {active ? "ACTIVE" : "EXPIRED"}
        </span>

        <button
          onClick={handleDownload}
          className="
            absolute top-4 right-4
            px-3 py-1 text-xs font-bold
            rounded-full
            bg-zinc-900/80 text-zinc-100
            hover:bg-zinc-800 transition
          "
        >
          Download ⬇️
        </button>
      </div>

      {/* Meme Info */}
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-fuchsia-500">
          {meme.title}
        </h1>
        {meme.description && (
          <p className="text-zinc-400">{meme.description}</p>
        )}
        <p className="text-xs text-zinc-500">
          Posted by: <span className="italic">Anonymous</span>
        </p>
        <p className="text-xs text-zinc-500">
          Created on:{" "}
          {new Date(meme.created_at).toLocaleString(undefined, {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </p>
        <p className="text-xs text-zinc-500">
          Ends on: {new Date(meme.last_date).toLocaleDateString()}
        </p>
      </div>

      {/* ACTIVE STATE */}
      {active && (
        <>
          <PostSubmission meme_id={meme.id} />
          <MemeSubmissions meme_id={meme.id} />
        </>
      )}

      {/* EXPIRED STATE */}
      {!active && <WinnerSubmissions meme_id={meme.id} />}
    </div>
  );
}
