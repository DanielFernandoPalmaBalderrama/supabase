// Reemplaza con tus credenciales de Supabase
export const SUPABASE_URL = "https://sczqbojfzcuxwhsqobls.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjenFib2pmemN1eHdoc3FvYmxzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyMTczMjgsImV4cCI6MjA3Nzc5MzMyOH0.WZizPYabvpf3HIuQf_XttW5IbC8_mUBycJWKI2PaKrs";

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
