import { supabase } from "./supabaseClient";
// sign up
export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { data, error }; // data.user or error
}

// sign in (email/password)
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error }; // data.session contains access_token
}

// magic link (email-only)
export async function signInMagic(email) {
  return supabase.auth.signInWithOtp({ email });
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  return { error };
}
