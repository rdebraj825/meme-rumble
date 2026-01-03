import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/supabase";

const sb = createClient<Database>(
  import.meta.env.VITE_PROJECT_URL,
  import.meta.env.VITE_API_KEY
);
export default sb;
