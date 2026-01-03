import type { Database } from "./supabase";
export type VoteInsert = Database["public"]["Tables"]["votes"]["Insert"];
export type VoteRow = Database["public"]["Tables"]["votes"]["Row"];
