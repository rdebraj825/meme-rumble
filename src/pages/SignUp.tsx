import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import AuthContext from "../contexts/AuthContext";
import { signUpUserWithEmailPassword } from "../supabase/services/authService";
import type { User } from "@supabase/supabase-js";

export default function SignUp() {
  const navigate = useNavigate();
  const user = useContext<User | null>(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // If already logged in, redirect
  useEffect(() => {
    if (user?.id) {
      navigate("/dashboard/memes");
    }
  }, [user?.id, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      await signUpUserWithEmailPassword({ email, password });

      setSuccess(
        "Account created 🎉 Check your email to verify before signing in."
      );
      setEmail("");
      setPassword("");
      navigate("/memes")
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Failed to sign up");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className="
      min-h-screen
      bg-zinc-950
      flex items-center justify-center
      px-4
      text-white
    "
    >
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-md
          bg-zinc-900
          border border-zinc-800
          rounded-3xl
          p-8
        "
      >
        <h1 className="text-3xl font-extrabold text-center mb-2">
          Join Meme Rumble 😈
        </h1>

        <p className="text-center text-zinc-400 mb-8">
          Create an account and start the chaos
        </p>

        {/* Error */}
        {error && (
          <div
            className="
            mb-4
            px-4 py-3
            bg-pink-500/20
            text-pink-400
            rounded-xl
            text-sm
          "
          >
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div
            className="
            mb-4
            px-4 py-3
            bg-lime-500/20
            text-lime-400
            rounded-xl
            text-sm
          "
          >
            {success}
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              px-4 py-3
              bg-zinc-950
              border border-zinc-800
              rounded-xl
              outline-none
              focus:border-fuchsia-500
            "
            placeholder="you@memerumble.com"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block mb-1 text-sm font-medium">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full
              px-4 py-3
              bg-zinc-950
              border border-zinc-800
              rounded-xl
              outline-none
              focus:border-fuchsia-500
            "
            placeholder="At least 6 characters"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            py-3
            rounded-2xl
            font-bold
            text-zinc-950
            bg-linear-to-r from-fuchsia-500 to-cyan-400
            hover:scale-[1.02]
            transition
            disabled:opacity-60
            disabled:cursor-not-allowed
          "
        >
          {loading ? "Creating account..." : "Sign Up 🚀"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-zinc-400 mt-6">
          Already have an account?{" "}
          <Link to="/sign-in" className="text-fuchsia-500 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
