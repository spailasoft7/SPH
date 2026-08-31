// ============================================================
// SPAILÃ HUB — Card Rendering (Phase 5: basic version)
// ============================================================
// Renders a generic card for any post. This already handles the
// "graceful degradation" rules from the spec (no image → text
// layout, no URL → no broken button). Phase 6 will branch this
// per content type (YouTube embeds, app-style buttons, etc).

function renderCard(post) {
  const hasThumbnail = !!post.thumbnail_url;
  const hasUrl = !!post.url;
  const date = formatDate(post.published_at || post.created_at);

  return `
    <article class="card ${hasThumbnail ? "card-with-image" : "card-text-only"}">
      ${post.pinned ? '<span class="card-pin">📌 Pinned</span>' : ""}
      ${hasThumbnail ? `<img class="card-thumb" src="${escapeHtmlPublic(post.thumbnail_url)}" alt="" loading="lazy" onerror="this.closest('.card').classList.remove('card-with-image'); this.closest('.card').classList.add('card-text-only'); this.remove();" />` : ""}
      <div class="card-body">
        <div class="card-meta">
          <span class="card-type">${escapeHtmlPublic(post.type)}</span>
          ${post.categories ? `<span class="card-category">${escapeHtmlPublic(post.categories.name)}</span>` : ""}
        </div>
        <h3 class="card-title">${escapeHtmlPublic(post.title)}</h3>
        ${post.description ? `<p class="card-desc">${escapeHtmlPublic(post.description)}</p>` : ""}
        <div class="card-footer">
          <time class="card-date">${date}</time>
          ${hasUrl ? `<a class="card-btn" href="${escapeHtmlPublic(post.url)}" target="_blank" rel="noopener">${ctaLabel(post.type)}</a>` : ""}
        </div>
      </div>
    </article>
  `;
}

function ctaLabel(type) {
  const labels = {
    App: "Open App",
    YouTube: "Watch on YouTube",
    Website: "Visit Site",
    Project: "View Project",
    Video: "Watch",
    Link: "Open Link",
  };
  return labels[type] || "Open";
}

function formatDate(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function escapeHtmlPublic(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}
