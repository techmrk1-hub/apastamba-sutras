/*
  APP LOGIC
  =========
  No build step, no framework — plain JS reading from data/content.js.
  Routing is done with the URL hash so it works on GitHub Pages with
  zero server configuration, e.g.:
    #/                     -> home
    #/work/grihya          -> list of a work's entries
    #/entry/grihya-1-1-1   -> a single entry
    #/search/some+query    -> search results
*/

const LANGS = [
  { code: "en", label: "English" },
  { code: "sa", label: "संस्कृत" },
  { code: "hi", label: "हिंदी" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ta", label: "தமிழ்" }
];

const NOT_TRANSLATED = {
  en: "Not yet translated.",
  sa: "अद्यापि अनूदितं नास्ति।",
  hi: "अभी अनुवादित नहीं है।",
  te: "ఇంకా అనువదించబడలేదు.",
  kn: "ಇನ್ನೂ ಅನುವಾದಿಸಲಾಗಿಲ್ಲ.",
  ta: "இன்னும் மொழிபெயர்க்கப்படவில்லை."
};

let currentLang = localStorage.getItem("site_lang") || "en";

const sidebarEl = document.getElementById("sidebar");
const mainEl = document.getElementById("main");
const langSwitcherEl = document.getElementById("lang-switcher");
const searchInputEl = document.getElementById("search-input");
const menuToggleEl = document.getElementById("menu-toggle");

/* ---------------- Language switcher ---------------- */
function renderLangSwitcher() {
  langSwitcherEl.innerHTML = "";
  LANGS.forEach(l => {
    const btn = document.createElement("button");
    btn.textContent = l.label;
    if (l.code === currentLang) btn.classList.add("active");
    btn.addEventListener("click", () => {
      currentLang = l.code;
      localStorage.setItem("site_lang", currentLang);
      renderLangSwitcher();
      renderSidebar();
      route();
    });
    langSwitcherEl.appendChild(btn);
  });
}

/* ---------------- Sidebar / table of contents ---------------- */
function renderSidebar() {
  sidebarEl.innerHTML = "";
  SITE_DATA.works.forEach(work => {
    const h2 = document.createElement("h2");
    h2.textContent = work.title[currentLang] || work.title.en;
    sidebarEl.appendChild(h2);

    const entries = SITE_DATA.entries.filter(e => e.work === work.id);
    entries.forEach(entry => {
      const a = document.createElement("a");
      a.className = "toc-item";
      a.href = `#/entry/${entry.id}`;
      const tag = document.createElement("span");
      tag.className = "ref-tag";
      tag.textContent = entry.ref;
      a.appendChild(tag);
      a.appendChild(document.createTextNode(entry.title[currentLang] || entry.title.en || "(untitled)"));
      sidebarEl.appendChild(a);
    });
  });
}

/* ---------------- Home page ---------------- */
function renderHome() {
  const div = document.createElement("div");
  div.className = "welcome";
  div.innerHTML = `
    <h1>Āpastamba Kalpa Sūtra — Study Edition</h1>
    <p class="sa-line">आपस्तम्बकल्पसूत्रम्</p>
    <p>The Gṛhya Sūtra and Dharma Sūtra of Āpastamba, with commentary in
       English, Sanskrit, Hindi, Telugu, Kannada and Tamil — built for
       teachers and students to read side by side.</p>
    <div class="work-cards"></div>
  `;
  const cardWrap = div.querySelector(".work-cards");
  SITE_DATA.works.forEach(work => {
    const firstEntry = SITE_DATA.entries.find(e => e.work === work.id);
    const card = document.createElement("div");
    card.className = "work-card";
    card.innerHTML = `<h3>${work.title[currentLang] || work.title.en}</h3>
      <p>${SITE_DATA.entries.filter(e => e.work === work.id).length} entries</p>`;
    card.addEventListener("click", () => {
      if (firstEntry) location.hash = `#/entry/${firstEntry.id}`;
    });
    cardWrap.appendChild(card);
  });
  mainEl.innerHTML = "";
  mainEl.appendChild(div);
}

/* ---------------- Single entry page ---------------- */
function renderEntry(id) {
  const entry = SITE_DATA.entries.find(e => e.id === id);
  if (!entry) {
    mainEl.innerHTML = "<p>Entry not found.</p>";
    return;
  }
  const work = SITE_DATA.works.find(w => w.id === entry.work);
  const commentary = entry.commentary[currentLang];
  const hasCommentary = commentary && commentary.trim().length > 0;

  const idx = SITE_DATA.entries.filter(e => e.work === entry.work);
  const pos = idx.findIndex(e => e.id === entry.id);
  const prev = idx[pos - 1];
  const next = idx[pos + 1];

  mainEl.innerHTML = `
    <span class="folio-marker">${work.title[currentLang] || work.title.en} &nbsp;·&nbsp; ${entry.ref}</span>
    <h1 class="entry-title sa-title">${entry.title.sa || ""}</h1>
    <h2 class="entry-title" style="font-size:1.1rem;font-weight:400;color:#555;">
      ${entry.title[currentLang] || entry.title.en || ""}
    </h2>

    <div class="sanskrit-block">${entry.sanskrit_text}</div>

    <hr class="thread-divider">

    <div class="commentary-block ${hasCommentary ? "" : "empty"}">
      ${hasCommentary ? commentary : NOT_TRANSLATED[currentLang]}
    </div>

    <div class="entry-nav">
      <span>${prev ? `<a href="#/entry/${prev.id}">&larr; ${prev.ref}</a>` : ""}</span>
      <span>${next ? `<a href="#/entry/${next.id}">${next.ref} &rarr;</a>` : ""}</span>
    </div>
  `;
  highlightActiveToc(entry.id);
}

function highlightActiveToc(id) {
  document.querySelectorAll(".toc-item").forEach(el => {
    el.classList.toggle("active", el.getAttribute("href") === `#/entry/${id}`);
  });
}

/* ---------------- Search ---------------- */
function renderSearch(query) {
  const q = query.toLowerCase();
  const results = SITE_DATA.entries.filter(e => {
    const fields = [
      e.title.en, e.title[currentLang],
      e.sanskrit_text,
      e.commentary.en, e.commentary[currentLang]
    ].filter(Boolean).join(" ").toLowerCase();
    return fields.includes(q);
  });

  const list = results.map(e => {
    const work = SITE_DATA.works.find(w => w.id === e.work);
    return `<li><a href="#/entry/${e.id}">
        <span class="ref-tag">${work.title[currentLang] || work.title.en} ${e.ref}</span>
        ${e.title[currentLang] || e.title.en || "(untitled)"}
      </a></li>`;
  }).join("");

  mainEl.innerHTML = `
    <h1 class="entry-title">Search results for "${query}"</h1>
    <ul class="search-results-list">${list || "<li>No matches found.</li>"}</ul>
  `;
}

/* ---------------- Router ---------------- */
function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [section, ...rest] = hash.split("/");

  if (!section) { renderHome(); return; }
  if (section === "entry") { renderEntry(rest.join("/")); return; }
  if (section === "search") { renderSearch(decodeURIComponent(rest.join("/"))); return; }
  if (section === "work") {
    // jump to first entry of that work
    const first = SITE_DATA.entries.find(e => e.work === rest[0]);
    if (first) location.hash = `#/entry/${first.id}`;
    return;
  }
  renderHome();
}

/* ---------------- Wiring ---------------- */
searchInputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && searchInputEl.value.trim()) {
    location.hash = `#/search/${encodeURIComponent(searchInputEl.value.trim())}`;
  }
});

menuToggleEl.addEventListener("click", () => {
  sidebarEl.classList.toggle("open");
});

window.addEventListener("hashchange", route);

renderLangSwitcher();
renderSidebar();
route();
