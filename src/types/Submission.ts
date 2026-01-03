import type { Database } from "./supabase";
export type SubmissionInsert =
  Database["public"]["Tables"]["meme_submissions"]["Insert"];
export type SubmissionRow =
  Database["public"]["Tables"]["meme_submissions"]["Row"];
export type SubmissionRowWithVoters = SubmissionRow & {
  voters: string[];
  votes_count: number;
};
