import sb from "../supabaseConfig";

// SIGN UP
export async function signUpUserWithEmailPassword(data: {
  email: string;
  password: string;
}) {
  const { error } = await sb.auth.signUp(data);
  if (error) throw error;
}

// SIGN IN
export async function signInUserWithEmailPassword(data: {
  email: string;
  password: string;
}) {
  const { error } = await sb.auth.signInWithPassword(data);
  if (error) throw error;
}

// SIGN OUT
export async function signOutUser() {
  const { error } = await sb.auth.signOut();
  if (error) throw error;
}
