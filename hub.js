// ============================================================
// SPAILÃ HUB — Public Hub Data Layer (Phase 5)
// ============================================================
// Fetches published posts + categories for the public site.
// RLS (Phase 1) means this can only ever see published = true
// rows, even though we're using the same anon client as admin.

async function fetchPublishedPosts() {
  const { data, error } = await supabaseClient
    .from("posts")
    .select("*, categories(name, slug)")
    .eq("published", true)
    .order("pinned", { ascending: false })
    .order("published_at", { ascending: false });

  if (error) throw error;
  return data;
}

async function fetchCategoriesList() {
  const { data, error } = await supabaseClient
    .from("categories")
    .select("id, name, slug")
    .order("name");

  if (error) throw error;
  return data;
}
