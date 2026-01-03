import { useContext, useMemo, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import type { SubmissionRowWithVoters } from "../types/Submission";
import { createVote, removeVote } from "../supabase/services/voteService";

type Props = {
  submission: SubmissionRowWithVoters;
};

export default function SubmissionCard({ submission }: Props) {
  const user = useContext(AuthContext);

  const [voters, setVoters] = useState<string[]>(submission.voters);
  const [votesCount, setVotesCount] = useState<number>(submission.votes_count);
  const [loading, setLoading] = useState(false);

  const isOwner = user?.id === submission.user_id;

  const hasVoted = useMemo(() => {
    if (!user) return false;
    return voters.includes(user.id);
  }, [voters, user]);

  async function handleVoteToggle() {
    if (!user || isOwner || loading) return;

    setLoading(true);
    try {
      if (hasVoted) {
        // REMOVE VOTE
        await removeVote(user.id, submission.id);

        setVoters((prev) => prev.filter((id) => id !== user.id));
        setVotesCount((prev) => prev - 1);
      } else {
        // CREATE VOTE
        await createVote({
          submission_id: submission.id,
          user_id: user.id,
        });

        setVoters((prev) => [...prev, user.id]);
        setVotesCount((prev) => prev + 1);
      }
    } catch (err) {
      console.error("Vote action failed", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
      {/* Submission Image */}
      <img
        src={submission.submission_url}
        alt="Submission"
        className="w-full max-h-105 object-contain bg-black"
      />

      {/* Footer */}
      <div className="px-4 py-3 space-y-2">
        {/* Anonymous & Date */}
        <p className="text-xs text-zinc-500">
          Anonymous • {new Date(submission.created_at).toLocaleString()}
        </p>

        {/* Votes */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-400">
            {votesCount} vote{votesCount !== 1 ? "s" : ""}
          </span>

          {/* Voting Button */}
          {!user ? (
            <span className="text-xs text-zinc-500">Login to vote</span>
          ) : isOwner ? (
            <span className="text-xs text-zinc-500">
              You can’t vote your own
            </span>
          ) : (
            <button
              onClick={handleVoteToggle}
              disabled={loading}
              className={`px-4 py-1 rounded-full text-sm font-bold transition ${
                hasVoted
                  ? "bg-pink-500 text-zinc-950"
                  : "bg-zinc-800 text-zinc-300 hover:bg-lime-500 hover:text-zinc-950"
              }`}
            >
              {loading ? "..." : hasVoted ? "Remove vote" : "Vote 👍"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
