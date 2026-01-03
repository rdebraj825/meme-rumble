import type { Database } from "./supabase";

export type MemeInsert = Database["public"]["Tables"]["memes"]["Insert"];
export type MemeRow = Database["public"]["Tables"]["memes"]["Row"];
export type MemeRowWithSubmissionCount = MemeRow & {
  submissions_count: number;
};
