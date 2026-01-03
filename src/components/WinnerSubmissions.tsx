import { useEffect, useState } from "react";
import type { SubmissionRowWithVoters } from "../types/Submission";
import { getAllSubmissionsWithVoterIds } from "../supabase/services/submissionService";

export default function WinnerSubmissions({ meme_id }: { meme_id: number }) {
  const [submissions, setSubmissions] = useState<SubmissionRowWithVoters[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWinners() {
      const data = await getAllSubmissionsWithVoterIds(meme_id);

      // Filter by meme_id and sort by votes descending
      const filtered = data
        .filter((s) => s.meme_id === meme_id)
        .sort((a, b) => b.votes_count - a.votes_count);

      setSubmissions(filtered);
      setLoading(false);
    }

    fetchWinners();
  }, [meme_id]);

  if (loading) return <p className="text-zinc-400">Loading winners...</p>;
  if (!submissions.length)
    return <p className="text-zinc-400">No submissions found 😢</p>;

  // Identify the max votes to highlight the winner
  const maxVotes = Math.max(...submissions.map((s) => s.votes_count));

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-fuchsia-400">🏆 Winners</h2>

      {submissions.map((s, i) => {
        const isWinner = s.votes_count === maxVotes && maxVotes > 0;

        return (
          <div
            key={s.id}
            className={`
              rounded-2xl overflow-hidden
              border
              ${
                isWinner
                  ? "border-yellow-400 bg-yellow-500/10"
                  : "border-zinc-800 bg-zinc-900"
              }
              shadow-md
              hover:scale-[1.02] transition
            `}
          >
            {/* Submission Image */}
            <div className="relative">
              <img
                src={s.submission_url}
                alt={`Submission #${i + 1}`}
                className="w-full max-h-100 object-cover"
              />
              <span
                className={`
                  absolute top-2 left-2 px-3 py-1 text-xs font-bold rounded-full
                  ${
                    isWinner
                      ? "bg-yellow-400 text-zinc-950"
                      : "bg-zinc-800 text-zinc-100"
                  }
                `}
              >
                #{i + 1} • {s.votes_count} votes
              </span>
            </div>

            {/* Anonymous & Date */}
            <div className="px-4 py-2 text-xs text-zinc-500">
              Anonymous • {new Date(s.created_at).toLocaleString()}
            </div>
          </div>
        );
      })}
    </div>
  );
}
