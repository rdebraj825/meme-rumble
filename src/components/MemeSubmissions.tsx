import { useEffect, useState } from "react";
import type { SubmissionRowWithVoters } from "../types/Submission";
import { getAllSubmissionsWithVoterIds } from "../supabase/services/submissionService";
import SubmissionCard from "./SubmissionCard";
export default function MemeSubmissions({ meme_id }: { meme_id: number }) {
  const [submissions, setSubmissions] = useState<SubmissionRowWithVoters[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    async function fetchSubmissions() {
      try {
        const data = await getAllSubmissionsWithVoterIds(meme_id);

        setSubmissions(data);
      } catch (error) {
        if (error instanceof Error) setError(error.message);
        else setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    }
    fetchSubmissions();
  }, [meme_id]);

  if (loading) {
    return <p className="text-center text-zinc-400">Loading submissions...</p>;
  }
  if (error) {
    return <p className="text-center text-pink-400">{error}</p>;
  }
  if (!submissions.length) {
    return (
      <p className="text-center text-zinc-500">
        No submissions yet. Be the first! 🚀
      </p>
    );
  }
  return (
    <>
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-fuchsia-400">
          Submissions ({submissions.length})
        </h2>
        <div className="grid gap-4">
          {submissions.map((submission) => (
            <SubmissionCard key={submission.id} submission={submission} />
          ))}
        </div>
      </div>
    </>
  );
}
