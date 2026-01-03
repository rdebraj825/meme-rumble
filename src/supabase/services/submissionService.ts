import sb from "../supabaseConfig";
import type {
  SubmissionInsert,
  SubmissionRow,
  SubmissionRowWithVoters,
} from "../../types/Submission";

// CREATE SUBMISSION
export async function createSubmission(
  data: SubmissionInsert
): Promise<SubmissionRow> {
  const { data: submissionData, error } = await sb
    .from("meme_submissions")
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return submissionData;
}

// UPLOAD SUBMISSION WITH IMAGE URL
export async function updateSubmissionWithImageUrl(
  id: number,
  submission_url: string
): Promise<SubmissionRow> {
  const { data, error } = await sb
    .from("meme_submissions")
    .update({ submission_url })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// DELETE SUBMISSION
export async function removeSubmission(id: number) {
  const { error } = await sb.from("meme_submissions").delete().eq("id", id);
  if (error) throw error;
}

// GET SUBMISSIONS
export async function getAllSubmissionsWithVoterIds(
  meme_id: number
): Promise<SubmissionRowWithVoters[]> {
  const { data, error } = await sb
    .from("meme_submissions")
    .select("*,votes(user_id)")
    .eq("meme_id", meme_id)
    .order("created_at", { ascending: false });
  if (error) throw error;
  const submissionsDataWithVoterIds = data.map((d) => ({
    id: d.id,
    created_at: d.created_at,
    meme_id: d.meme_id,
    submission_url: d.submission_url,
    user_id: d.user_id,
    voters: d.votes ? d.votes.map((v) => v.user_id) : [],
    votes_count: d.votes ? d.votes.length : 0,
  }));
  return submissionsDataWithVoterIds;
}

// GET SUBMISSION
export async function getSingleSubmissionById(
  id: number
): Promise<SubmissionRowWithVoters | null> {
  const { data, error } = await sb
    .from("meme_submissions")
    .select("*,votes(user_id)")
    .eq("id", id)
    .maybeSingle();
  if (!data) return null;
  const submissionDataWithVoteCounts = {
    id: data.id,
    created_at: data.created_at,
    meme_id: data.meme_id,
    submission_url: data.submission_url,
    user_id: data.user_id,
    voters: data.votes ? data.votes.map((v) => v.user_id) : [],
    votes_count: data.votes ? data.votes.length : 0,
  };

  if (error) throw error;
  return submissionDataWithVoteCounts;
}

// // GET SUBMISSION BY USER ID
// export async function getSingleMemeByUserId(
//   user_id: string
// ): Promise<SubmissionRow[]> {
//   const { data, error } = await sb
//     .from("meme_submissions")
//     .select()
//     .eq("user_id", user_id);
//   if (error) throw error;
//   return data;
// }
