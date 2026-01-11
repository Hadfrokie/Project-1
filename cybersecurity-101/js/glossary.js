(function(){
  const { $, escapeHTML } = window.CYBER101_UTILS;
  const termsEl = $("#terms");
  const searchEl = $("#gSearch");

  const glossary = window.CYBER101.glossary.slice().sort((a,b) =>
    a.term.localeCompare(b.term)
  );

  function render(){
    const q = (searchEl.value || "").trim().toLowerCase();
    const filtered = glossary.filter(t =>
      !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
    );

    termsEl.innerHTML = filtered.length
      ? filtered.map(t => `
          <div class="card" style="margin-bottom:12px">
            <h3 style="margin:0 0 6px 0">${escapeHTML(t.term)}</h3>
            <p class="lead" style="margin:0">${escapeHTML(t.definition)}</p>
          </div>
        `).join("")
      : `<div class="card"><p class="lead">No matching terms.</p></div>`;
  }

  searchEl.addEventListener("input", render);
  render();
})();
