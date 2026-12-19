
const SUPABASE_URL = "https://njtjhzicviynvansjejm.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_2pp-xH8948Pfi33CojQLkw_omP09n6q";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
