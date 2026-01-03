import { useContext, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import {
  createSubmission,
  updateSubmissionWithImageUrl,
} from "../supabase/services/submissionService";
import { uploadSubmissionImage } from "../supabase/services/storageService";

type Props = {
  meme_id: number;
};

export default function PostSubmission({ meme_id }: Props) {
  const user = useContext(AuthContext);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!user) {
      setError("You must be logged in to submit.");
      return;
    }

    if (!file) {
      setError("Please select an image.");
      return;
    }

    setLoading(true);
    try {
      // 1️⃣ Create submission row (NO image yet)
      const submission = await createSubmission({
        meme_id,
        user_id: user.id,
        submission_url: "",
      });

      // 2️⃣ Upload image using submission.id
      const publicUrl = await uploadSubmissionImage(user.id, file);

      if (!publicUrl) throw new Error("Image upload failed");

      // 3️⃣ Update submission with image URL
      await updateSubmissionWithImageUrl(submission.id, publicUrl);

      setSuccess("Submission posted successfully 🚀");
      setFile(null);
      setPreview(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
      <h3 className="text-lg font-bold text-fuchsia-400 mb-4">
        Submit Your Meme 🖼️
      </h3>

      {error && (
        <p className="mb-3 bg-pink-500/20 text-pink-400 p-3 rounded-xl text-sm">
          {error}
        </p>
      )}

      {success && (
        <p className="mb-3 bg-lime-500/20 text-lime-400 p-3 rounded-xl text-sm">
          {success}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="text-sm text-zinc-400"
        />

        {preview && (
          <div className="rounded-2xl overflow-hidden border border-zinc-800">
            <img
              src={preview}
              alt="Preview"
              className="w-full max-h-75 object-cover"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-2xl font-bold text-zinc-950 bg-linear-to-r from-fuchsia-500 to-cyan-400 hover:scale-[1.02] transition disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Post Submission 🚀"}
        </button>
      </form>
    </div>
  );
}
