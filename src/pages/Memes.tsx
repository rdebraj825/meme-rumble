import { useEffect, useState } from "react";
import { getAllMemes } from "../supabase/services/memeService";
import { Link } from "react-router";
import SearchBar from "../components/SearchBar";
type Meme = {
  id: number;
  title: string;
  meme_url: string;
  last_date: string;
  submissions_count: number;
};

export default function Memes() {
  const [memes, setMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchMemes() {
      setLoading(true);
      try {
        const data = await getAllMemes(search);
        setMemes(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch memes.");
      } finally {
        setLoading(false);
      }
    }
    fetchMemes();
  }, [search]);

  const isActive = (lastDate: string) => {
    const todayUtc = new Date().toISOString().split("T")[0];

    return todayUtc < lastDate;
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold text-fuchsia-500 mb-6 text-center">
        Meme Templates 🎭
      </h1>

      {/* 🔍 SEARCH BAR */}
      <SearchBar search={search} setSearch={setSearch} />
      
      {loading && <p className="text-center text-zinc-400">Loading memes...</p>}

      {error && (
        <p className="text-center text-pink-400 bg-pink-500/20 p-3 rounded-xl">
          {error}
        </p>
      )}

      {!loading && !memes.length && (
        <p className="text-center text-zinc-400">No memes found 😢</p>
      )}

      <div className="flex flex-col gap-6">
        {memes.map((meme) => {
          const active = isActive(meme.last_date);

          return (
            <Link key={meme.id} to={`${meme.id}`}>
              <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition">
                {/* Meme Image */}
                <div className="relative w-full">
                  <img
                    src={meme.meme_url || "/placeholder.png"}
                    alt={meme.title}
                    className="w-full max-h-100 object-cover"
                  />

                  {/* STATUS BADGE */}
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full ${
                      active
                        ? "bg-lime-500 text-zinc-950"
                        : "bg-pink-500 text-zinc-950"
                    }`}
                  >
                    {active ? "ACTIVE" : "EXPIRED"}
                  </span>
                </div>

                {/* Meme Info */}
                <div className="p-4 space-y-1">
                  <h2 className="text-lg font-bold text-fuchsia-400">
                    {meme.title}
                  </h2>

                  <p className="text-zinc-400 text-sm">
                    Submissions: {meme.submissions_count}
                  </p>

                  <p className="text-zinc-500 text-xs">
                    Ends on: {new Date(meme.last_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
