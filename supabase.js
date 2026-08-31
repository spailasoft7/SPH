// ============================================================
// SPAILÃ HUB — Supabase Client
// ============================================================
// This file creates ONE shared Supabase client used by every
// other script (hub.js, admin.js, cards.js, etc).
//
// IMPORTANT: Only the ANON/PUBLIC key goes here. Never put the
// service_role key in frontend code — RLS policies (set up in
// Phase 1) are what actually protect your data, not this key.
//
// Find these values in: Supabase Dashboard > Project Settings > API

const SUPABASE_URL = "https://gkjuuxecuvzqxcwbqfbt.supabase.co"; // e.g. https://xxxxx.supabase.co
const SUPABASE_ANON_KEY = "sb_publishable_OVunMiRmWtol0ouXyIa3Og_eUNnXeIJ";


// Loaded via the Supabase CDN script tag in the HTML <head>
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
