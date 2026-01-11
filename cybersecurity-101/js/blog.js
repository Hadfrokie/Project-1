(function(){
  const { $, escapeHTML, formatDate } = window.CYBER101_UTILS;

  const postsEl = $("#posts");
  const searchEl = $("#search");
  const categoryEl = $("#category");

  const categories = window.CYBER101.categories;
  categories.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categoryEl.appendChild(opt);
  });

  let posts = window.CYBER101.posts.slice().sort((a,b) => (b.date > a.date ? 1 : -1));

  function matches(p, q, cat){
    const query = q.trim().toLowerCase();
    const inText =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.excerpt.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      (p.tags || []).join(" ").toLowerCase().includes(query);

    const inCat = !cat || p.category === cat;
    return inText && inCat;
  }

  function card(p){
    return `
      <article class="card post-card">
        <div class="meta">${escapeHTML(p.category)} • ${formatDate(p.date)} • ${p.minutes} min</div>
        <h3>${escapeHTML(p.title)}</h3>
        <p>${escapeHTML(p.excerpt)}</p>
        <p style="margin-top:12px">
          <a class="btn good" href="post.html?id=${encodeURIComponent(p.id)}">Read →</a>
        </p>
      </article>
    `;
  }

  function render(){
    const q = searchEl.value || "";
    const cat = categoryEl.value || "";
    const filtered = posts.filter(p => matches(p, q, cat));
    postsEl.innerHTML = filtered.length
      ? filtered.map(card).join("")
      : `<div class="card"><p class="lead">No posts found. Try a different search.</p></div>`;
  }

  searchEl.addEventListener("input", render);
  categoryEl.addEventListener("change", render);

  render();
})();
