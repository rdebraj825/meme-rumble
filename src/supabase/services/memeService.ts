import sb from "../supabaseConfig";
import type {
  MemeInsert,
  MemeRow,
  MemeRowWithSubmissionCount,
} from "../../types/Meme";

// CREATE MEME
export async function createMeme(data: MemeInsert): Promise<MemeRow> {
  const { data: memeData, error } = await sb
    .from("memes")
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return memeData;
}

// UPLOAD MEME WITH IMAGE URL
export async function updateMemeWithImageUrl(
  id: number,
  meme_url: string
): Promise<MemeRow> {
  const { data, error } = await sb
    .from("memes")
    .update({ meme_url })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// UPDATE MEME
export async function updateMeme(
  id: number,
  title: string,
  description: string
): Promise<MemeRow> {
  const { data, error } = await sb
    .from("memes")
    .update({ title, description })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  if (error) throw error;
  return data;
}

// DELETE MEME
export async function removeMeme(id: number) {
  const { error } = await sb.from("memes").delete().eq("id", id);
  if (error) throw error;
}

// GET MEMES
export async function getAllMemes(
  search = ""
): Promise<MemeRowWithSubmissionCount[]> {
  const { data, error } = await sb
    .from("memes")
    .select("*,meme_submissions(count)")
    .ilike("title", `%${search}%`)
    .order("created_at", { ascending: false });
  if (error) throw error;

  const memesDataWithSubmissionCounts = data.map((d) => ({
    id: d.id,
    created_at: d.created_at,
    description: d.description,
    title: d.title,
    user_id: d.user_id,
    meme_url: d.meme_url,
    last_date: d.last_date,
    submissions_count: d.meme_submissions?.[0]?.count ?? 0,
  }));
  return memesDataWithSubmissionCounts;
}

// GET MEME
export async function getSingleMemeById(
  id: number
): Promise<MemeRowWithSubmissionCount | null> {
  const { data, error } = await sb
    .from("memes")
    .select("*,meme_submissions(count)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return {
    id: data.id,
    created_at: data.created_at,
    description: data.description,
    title: data.title,
    user_id: data.user_id,
    meme_url: data.meme_url,
    last_date: data.last_date,
    submissions_count: data.meme_submissions?.[0]?.count ?? 0,
  };
}

// GET MEME BY USER ID
export async function getSingleMemeByUserId(
  user_id: string
): Promise<MemeRowWithSubmissionCount[]> {
  const { data, error } = await sb
    .from("memes")
    .select("*,meme_submissions(count)")
    .eq("user_id", user_id);
  if (error) throw error;
  const memesDataWithSubmissionCounts = data.map((d) => ({
    id: d.id,
    created_at: d.created_at,
    description: d.description,
    title: d.title,
    user_id: d.user_id,
    meme_url: d.meme_url,
    last_date: d.last_date,
    submissions_count: d.meme_submissions?.[0]?.count ?? 0,
  }));
  return memesDataWithSubmissionCounts;
}
