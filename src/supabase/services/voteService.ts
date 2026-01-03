import sb from "../supabaseConfig";
import type { VoteInsert, VoteRow } from "../../types/Vote";

// CREATE VOTE
export async function createVote(data: VoteInsert): Promise<VoteRow> {
  const { data: voteData, error } = await sb
    .from("votes")
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return voteData;
}

// DELETE VOTE
export async function removeVote(user_id:string, submission_id: number) {
  const { error } = await sb
    .from("votes")
    .delete()
    .eq("user_id", user_id)
    .eq("submission_id", submission_id);
  if (error) throw error;
}

// GET VOTE COUNT
// export async function getSubmissionVoteCount(submission_id: number) {
//   const { count, error } = await sb
//     .from("votes")
//     .select("*", { count: "exact", head: true })
//     .eq("submission_id", submission_id);
//   if (error) throw error;
//   return count;
// }
