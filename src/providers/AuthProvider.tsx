import { useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import type { User } from "@supabase/supabase-js";
import sb from "../supabase/supabaseConfig";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const {
        data: { user },
      } = await sb.auth.getUser();
      setUser(user ?? null);
      setLoading(false);
    };
    init();

    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);

      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <p>Loading...</p>;
  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>;
}
