import sb from "../supabaseConfig";

// UPLOAD MEME IMAGE
export async function uploadMemeImage(user_id: string, file: File) {
  const fileExt = file.name.split(".")[1];
  const filePath = `${user_id}/${crypto.randomUUID()}.${fileExt}`;
  const { data, error } = await sb.storage
    .from("meme_images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (!data) return null;

  const {
    data: { publicUrl },
  } = sb.storage.from("meme_images").getPublicUrl(data.path);
  if (error) throw error;
  return publicUrl;
}

// DOWNLOAD MEME IMAGE
export async function downloadMemeImage(filePath: string) {
  const { data } = await sb.storage.from("meme_images").download(filePath);
  return data;
}

// UPLOAD SUBMISSION IMAGE
export async function uploadSubmissionImage(user_id: string, file: File) {
  const fileExt = file.name.split(".")[1];
  const filePath = `${user_id}/${crypto.randomUUID()}.${fileExt}`;
  const { data, error } = await sb.storage
    .from("submission_images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (!data) return null;

  const {
    data: { publicUrl },
  } = sb.storage.from("submission_images").getPublicUrl(data.path);
  if (error) throw error;
  return publicUrl;
}
