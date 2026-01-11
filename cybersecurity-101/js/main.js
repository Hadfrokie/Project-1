(function () {
  function $(sel) { return document.querySelector(sel); }
  function escapeHTML(s){
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    }[c]));
  }
  function formatDate(iso){
    // Keep it simple: YYYY-MM-DD
    return iso;
  }

  window.CYBER101_UTILS = { $, escapeHTML, formatDate };

  // Highlight active nav link based on current file name
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
})();
