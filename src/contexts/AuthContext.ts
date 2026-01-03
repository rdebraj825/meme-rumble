import type { User } from "@supabase/supabase-js";
import { createContext } from "react";
const AuthContext = createContext<User | null>(null);
export default AuthContext;
