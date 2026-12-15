// Nightingale Dungeon — Multi-Book Field Library Engine
// Manages 3 leather-bound volumes (Primer, Codex, Bestiary), fixed-size spreads,
// cross-book Ctrl+K search, keyboard arrow page turning, theme memory & bookmarks.

(function () {
  const STORAGE_THEME = "nightingale_theme_v1";
  const STORAGE_BOOKMARKS = "nightingale_bookmarks_v2";
  const UPDATE_URL = "https://raw.githubusercontent.com/Krazyle/Nightingale-Dungeons/main/nightingale_handbook.html";

  const BOOKS = [window.BOOK_PRIMER, window.BOOK_CODEX, window.BOOK_BESTIARY];
  let activeBookId = BOOKS[0].id;
  let activeSpreadId = BOOKS[0].spreads[0].id;
  let bookmarks = []; // [{ bookId, spreadId }]
  let searchIndex = [];

  function getBook(id) {
    return BOOKS.find(b => b.id === id) || BOOKS[0];
  }

  function loadPrefs() {
    try {
      if (localStorage.getItem(STORAGE_THEME) === "candlelit") {
        document.body.classList.add("candlelit");
      }
      const saved = JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || "[]");
      if (Array.isArray(saved)) bookmarks = saved;
    } catch (_) {}
  }

  function saveTheme() {
    try {
      localStorage.setItem(STORAGE_THEME, document.body.classList.contains("candlelit") ? "candlelit" : "parchment");
    } catch (_) {}
  }

  function saveBookmarks() {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(bookmarks));
    } catch (_) {}
  }

  function buildSearchIndex() {
    const D = window.HANDBOOK_DATA;
    searchIndex = [];

    BOOKS.forEach(book => {
      book.spreads.forEach(s => {
        searchIndex.push({
          title: `[${book.volume}] ${s.tabLabel} — ${s.title}`,
          sub: s.keywords,
          bookId: book.id,
          spreadId: s.id
        });
      });
    });

    D.outcomes.forEach(o => searchIndex.push({
      title: `[Codex] Ending: ${o.label}`,
      sub: `${o.bag} · ${o.pay} · ${o.tickets}`,
      bookId: "codex",
      spreadId: "c-endings",
      action: () => App.selectOutcome(o.id)
    }));
    D.pacts.forEach(p => searchIndex.push({ title: `[Codex] Pact: ${p.name}`, sub: `${p.combos} — ${p.desc}`, bookId: "codex", spreadId: "c-pacts" }));
    D.tallyGifts.forEach(g => searchIndex.push({ title: `[Codex] Tally Gift: ${g.name}`, sub: `${g.desc} (Observed: ${g.observed})`, bookId: "codex", spreadId: "c-gifts" }));
    D.townLevels.forEach((t, i) => searchIndex.push({
      title: `[Codex] ${t.town}`,
      sub: t.unlocks,
      bookId: "codex",
      spreadId: i < 5 ? "c-forge" : "c-town-late"
    }));
    D.bounties.forEach(b => searchIndex.push({ title: `[Codex] Bounty: ${b.name}`, sub: b.task, bookId: "codex", spreadId: "c-town-late" }));
    D.lessons.forEach(l => searchIndex.push({ title: `[Codex] Lesson (${l.lv}): ${l.name}`, sub: "1,000–2,500 Bloodstones + 300 XP", bookId: "codex", spreadId: "c-honors" }));
    D.mastery.forEach(m => searchIndex.push({ title: `[Codex] Mastery ${m.lv}`, sub: m.unlock, bookId: "codex", spreadId: "c-mastery" }));
    D.glossary.forEach(g => searchIndex.push({ title: `[Codex] ${g.term}`, sub: g.def, bookId: "codex", spreadId: "c-resets" }));
    D.monsters.forEach(m => searchIndex.push({ title: `[Bestiary] ${m.name}`, sub: m.trick, bookId: "bestiary", spreadId: "b-monsters" }));
  }

  function renderShelf() {
    const shelf = document.getElementById("shelf-switcher");
    shelf.innerHTML = BOOKS.map(b => `
      <button id="shelf-${b.id}" class="book-spine-btn" onclick="App.openBook('${b.id}')">
        ${b.volume} · ${b.title}
      </button>
    `).join("");
  }

  function renderBook(book) {
    const cover = document.getElementById("leather-cover");
    cover.className = `leather-cover ${book.themeClass}`;

    const container = document.getElementById("book-spreads");
    const railHeader = document.getElementById("index-rail-header");
    const railList = document.getElementById("index-rail-list");

    container.innerHTML = book.spreads.map((s, idx) => {
      const prev = idx > 0 ? book.spreads[idx - 1] : null;
      const next = idx < book.spreads.length - 1 ? book.spreads[idx + 1] : null;
      return `
        <div id="spread-${s.id}" class="spread" style="display:none;">
          <article class="page page-left">
            <div class="page-body">${s.leftHtml}</div>
            <div class="folio">
              ${prev ? `<button class="page-turn" onclick="App.openSpread('${prev.id}')">← ${prev.tabLabel}</button>` : `<span>${book.volume} · ${book.title}</span>`}
              <span>— ${s.folioLeft} —</span>
            </div>
          </article>
          <article class="page page-right">
            <div class="page-body">${s.rightHtml}</div>
            <div class="folio">
              <span>— ${s.folioRight} —</span>
              ${next ? `<button class="page-turn" onclick="App.openSpread('${next.id}')">${next.tabLabel} →</button>` : `<span>End of ${book.volume}</span>`}
            </div>
          </article>
        </div>
      `;
    }).join("");

    if (railHeader) {
      railHeader.innerHTML = `
        <div class="index-rail-vol">${book.volume}</div>
        <div class="index-rail-title">${book.title}</div>
      `;
    }

    if (railList) {
      railList.innerHTML = book.spreads.map(s => `
        <button id="tab-${s.id}" class="index-rail-btn" onclick="App.openSpread('${s.id}')">
          <span>${s.tabLabel} — ${s.title}</span>
          <span id="star-${s.id}" class="index-rail-star"></span>
        </button>
      `).join("");
    }

    populateActiveBookTables(book.id);
  }

  function populateActiveBookTables(bookId) {
    const D = window.HANDBOOK_DATA;

    if (bookId === "codex") {
      // Run Outcomes
      const outTabs = document.getElementById("outcome-tabs");
      if (outTabs) {
        outTabs.innerHTML = D.outcomes.map((o, i) => `
          <button id="out-btn-${o.id}" class="ledger-btn ${i === 0 ? "active" : ""}" onclick="App.selectOutcome('${o.id}')">${o.label}</button>
        `).join("");
        App.selectOutcome(D.outcomes[0].id);
      }

      // Traps
      const trapsEl = document.getElementById("traps-tbody");
      if (trapsEl) {
        trapsEl.innerHTML = D.traps.map(t => `
          <tr><td><span class="cmd">${t.cmd}</span></td><td>${t.risk}</td><td><strong>${t.payout}</strong></td></tr>
        `).join("");
      }

      // Balanced 19 Pacts across left & right pages
      App.filterPacts("all");

      // Tally Gifts
      const giftsEl = document.getElementById("gifts-tbody");
      if (giftsEl) {
        giftsEl.innerHTML = D.tallyGifts.map(g => `
          <tr>
            <td><strong>${g.name}</strong><div class="pact-combos">Observed: ${g.observed}</div></td>
            <td>${g.desc}</td>
          </tr>
        `).join("");
      }

      // Town 1-5 & Town 6-10
      const tEarly = document.getElementById("town-early-tbody");
      if (tEarly) {
        tEarly.innerHTML = D.townLevels.slice(0, 5).map(t => `
          <tr><td><strong>${t.town}</strong></td><td>${t.unlocks}</td></tr>
        `).join("");
      }
      const tLate = document.getElementById("town-late-tbody");
      if (tLate) {
        tLate.innerHTML = D.townLevels.slice(5).map(t => `
          <tr><td><strong>${t.town}</strong></td><td>${t.unlocks}</td></tr>
        `).join("");
      }

      // Bounties & Lessons
      const bntEl = document.getElementById("bounties-tbody");
      if (bntEl) {
        bntEl.innerHTML = D.bounties.map(b => `
          <tr><td style="width:28%;"><strong>${b.name}</strong></td><td>${b.task}</td></tr>
        `).join("");
      }
      const lesEl = document.getElementById("lessons-tbody");
      if (lesEl) {
        lesEl.innerHTML = D.lessons.map(l => `
          <tr><td><strong>${l.lv}</strong></td><td>${l.name}</td></tr>
        `).join("");
      }

      // Mastery split cleanly across Early (1-10) & Late (11-20)
      const masEarly = document.getElementById("mastery-early-tbody");
      if (masEarly) {
        masEarly.innerHTML = D.mastery.slice(0, 10).map(m => `
          <tr><td><strong>${m.lv}</strong></td><td>${m.unlock}</td></tr>
        `).join("");
      }
      const masLate = document.getElementById("mastery-late-tbody");
      if (masLate) {
        masLate.innerHTML = D.mastery.slice(10).map(m => `
          <tr><td><strong>${m.lv}</strong></td><td>${m.unlock}</td></tr>
        `).join("");
      }

      // Milestones
      const msB = document.getElementById("ms-banked-tbody");
      if (msB) {
        msB.innerHTML = D.milestonesBanked.map(m => `
          <tr><td style="width:36%;"><strong>${m.count} runs</strong></td><td>${m.reward}</td></tr>
        `).join("");
      }
      const msM = document.getElementById("ms-monarch-tbody");
      if (msM) {
        msM.innerHTML = D.milestonesMonarch.map(m => `
          <tr><td style="width:36%;"><strong>${m.count} kills</strong></td><td>${m.reward}</td></tr>
        `).join("");
      }

      // Glossary (all unique terms)
      const glEl = document.getElementById("glossary-tbody");
      if (glEl) {
        glEl.innerHTML = D.glossary.map(g => `
          <tr><td style="width:34%;"><strong>${g.term}</strong></td><td>${g.def}</td></tr>
        `).join("");
      }
    }

    if (bookId === "bestiary") {
      const stancesEl = document.getElementById("stances-tbody");
      if (stancesEl) {
        stancesEl.innerHTML = D.stances.map(s => `
          <tr><td><span class="cmd">${s.cmd}</span></td><td>${s.effect}</td><td>${s.artTier}</td></tr>
        `).join("");
      }

      const mLeft = document.getElementById("monsters-left");
      const mRight = document.getElementById("monsters-right");
      const renderBeast = m => `
        <div class="beast-entry">
          <div class="beast-name">${m.name}</div>
          <p style="margin:0; font-size:12.5px;">${m.trick}</p>
        </div>
      `;
      if (mLeft) mLeft.innerHTML = D.monsters.slice(0, 3).map(renderBeast).join("");
      if (mRight) mRight.innerHTML = D.monsters.slice(3).map(renderBeast).join("");
    }
  }

  function renderBookmarks() {
    const strip = document.getElementById("bookmark-strip");
    const starBtn = document.getElementById("btn-bookmark");
    const isStarred = bookmarks.some(b => b.bookId === activeBookId && b.spreadId === activeSpreadId);

    starBtn.textContent = isStarred ? "★ Bookmarked" : "☆ Bookmark";
    starBtn.classList.toggle("starred", isStarred);

    // Update stars inside the left index rail
    const curBook = getBook(activeBookId);
    curBook.spreads.forEach(s => {
      const st = document.getElementById(`star-${s.id}`);
      if (st) {
        const pinned = bookmarks.some(b => b.bookId === activeBookId && b.spreadId === s.id);
        st.textContent = pinned ? "★" : "";
      }
    });

    if (bookmarks.length === 0) {
      strip.classList.remove("visible");
      strip.innerHTML = "";
      return;
    }

    strip.classList.add("visible");
    strip.innerHTML = `<span>Pinned:</span>` + bookmarks.map(bm => {
      const book = getBook(bm.bookId);
      const sp = book.spreads.find(x => x.id === bm.spreadId);
      if (!sp) return "";
      return `<button class="bm-chip" onclick="App.openBook('${book.id}', '${sp.id}')">★ ${book.volume} ${sp.tabLabel}</button>`;
    }).join("");
  }

  function updateShelfActive() {
    BOOKS.forEach(b => {
      const btn = document.getElementById(`shelf-${b.id}`);
      if (!btn) return;
      btn.className = "book-spine-btn";
      if (b.id === activeBookId) btn.classList.add(`active-${b.id}`);
    });
  }

  window.App = {
    openBook(bookId, spreadId) {
      const book = getBook(bookId);
      const needRender = activeBookId !== book.id || !document.getElementById(`spread-${book.spreads[0].id}`);
      activeBookId = book.id;
      if (needRender) renderBook(book);
      updateShelfActive();
      App.openSpread(spreadId || book.spreads[0].id);
    },

    openSpread(spreadId) {
      const book = getBook(activeBookId);
      const target = book.spreads.find(s => s.id === spreadId) || book.spreads[0];
      activeSpreadId = target.id;
      book.spreads.forEach(s => {
        const el = document.getElementById(`spread-${s.id}`);
        const tab = document.getElementById(`tab-${s.id}`);
        if (el) el.style.display = s.id === activeSpreadId ? "grid" : "none";
        if (tab) tab.classList.toggle("active", s.id === activeSpreadId);
      });
      renderBookmarks();
    },

    flipPage(delta) {
      const book = getBook(activeBookId);
      const idx = book.spreads.findIndex(s => s.id === activeSpreadId);
      const nextIdx = idx + delta;
      if (nextIdx >= 0 && nextIdx < book.spreads.length) {
        App.openSpread(book.spreads[nextIdx].id);
      }
    },

    selectOutcome(id) {
      const D = window.HANDBOOK_DATA.outcomes;
      const item = D.find(o => o.id === id) || D[0];
      document.querySelectorAll("#outcome-tabs .ledger-btn").forEach(b => b.classList.remove("active"));
      const btn = document.getElementById(`out-btn-${item.id}`);
      if (btn) btn.classList.add("active");
      const box = document.getElementById("outcome-box");
      if (!box) return;
      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div class="codex-box-title" style="margin:0;">Expedition Ledger</div>
          <span class="stamp">${item.stamp}</span>
        </div>
        <div class="outcome-grid">
          <div><div class="outcome-label">Run Bag</div><div class="outcome-val">${item.bag}</div></div>
          <div><div class="outcome-label">Path Pay</div><div class="outcome-val">${item.pay}</div></div>
          <div><div class="outcome-label">Tickets &amp; Gu</div><div class="outcome-val">${item.tickets}</div></div>
          <div><div class="outcome-label">Credit</div><div class="outcome-val">${item.credit}</div></div>
        </div>
        <p style="margin:9px 0 0; padding-top:7px; border-top:1px solid var(--rule); color:var(--ink-soft); font-size:12px;">${item.note}</p>
      `;
    },

    filterPacts(cat, btn) {
      if (btn) {
        document.querySelectorAll("#pact-filter-tabs .ledger-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      }
      const rows = window.HANDBOOK_DATA.pacts.filter(p => cat === "all" || p.cat === cat);
      // Balance visual height: left page holds the filter bar, so put 8 on left when showing all 19
      const split = rows.length === 19 ? 8 : Math.ceil(rows.length / 2);
      const leftRows = rows.slice(0, split);
      const rightRows = rows.slice(split);

      const leftEl = document.getElementById("pacts-left-tbody");
      const rightEl = document.getElementById("pacts-right-tbody");
      const renderPactRow = p => `
        <tr>
          <td><strong>${p.name}</strong><div class="pact-combos">${p.combos}</div></td>
          <td>${p.desc}</td>
        </tr>
      `;
      if (leftEl) leftEl.innerHTML = leftRows.map(renderPactRow).join("");
      if (rightEl) {
        rightEl.innerHTML = rightRows.length
          ? rightRows.map(renderPactRow).join("")
          : `<tr><td colspan="2" style="color:var(--ink-faint); font-style:italic;">All matching Pacts shown on the facing page.</td></tr>`;
      }
    },

    toggleIndex() {
      const rail = document.getElementById("index-rail");
      const btn = document.getElementById("btn-index");
      const collapsed = rail.classList.toggle("collapsed");
      btn.textContent = collapsed ? "Show Index" : "Hide Index";
    },

    async checkUpdate() {
      const btn = document.getElementById("btn-update");
      if (!btn || !window.__TAURI__ || !window.__TAURI__.core) return;
      btn.disabled = true;
      btn.textContent = "Checking…";
      try {
        const res = await fetch(UPDATE_URL + "?t=" + Date.now(), { cache: "no-store" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const html = await res.text();
        if (!html.trim().startsWith("<!DOCTYPE html>") || !html.includes("Nightingale Dungeon")) {
          throw new Error("Invalid handbook file");
        }
        await window.__TAURI__.core.invoke("save_update", { html });
        btn.textContent = "Updated!";
        setTimeout(() => location.reload(), 500);
      } catch (err) {
        btn.textContent = "Update failed";
        btn.title = String(err && err.message ? err.message : err);
        setTimeout(() => {
          btn.textContent = "Update";
          btn.disabled = false;
        }, 2500);
      }
    },

    toggleTheme() {
      const dark = document.body.classList.toggle("candlelit");
      document.getElementById("theme-btn").textContent = dark ? "Parchment" : "Candlelit";
      saveTheme();
    },

    toggleBookmark() {
      const idx = bookmarks.findIndex(b => b.bookId === activeBookId && b.spreadId === activeSpreadId);
      if (idx >= 0) bookmarks.splice(idx, 1);
      else bookmarks.push({ bookId: activeBookId, spreadId: activeSpreadId });
      saveBookmarks();
      renderBookmarks();
    },

    doSearch() {
      const input = document.getElementById("quick-search");
      const box = document.getElementById("search-results");
      const q = input.value.trim().toLowerCase();
      if (!q) { box.style.display = "none"; return; }

      const hits = searchIndex.filter(x =>
        x.title.toLowerCase().includes(q) || x.sub.toLowerCase().includes(q)
      ).slice(0, 12);

      box.innerHTML = hits.map((h, i) => `
        <button class="search-item" data-hit="${i}">
          <div class="search-item-title">${h.title}</div>
          <div class="search-item-sub">${h.sub}</div>
        </button>
      `).join("") || `<div style="padding:8px; font-size:12px; color:var(--ink-faint);">No matching entries across any volume.</div>`;

      box.querySelectorAll(".search-item").forEach((btn, idx) => {
        btn.addEventListener("click", () => {
          const hit = hits[idx];
          App.openBook(hit.bookId, hit.spreadId);
          if (hit.action) hit.action();
          box.style.display = "none";
          input.value = "";
        });
      });

      box.style.display = "block";
    }
  };

  // Init
  loadPrefs();
  document.getElementById("theme-btn").textContent = document.body.classList.contains("candlelit") ? "Parchment" : "Candlelit";
  if (window.__TAURI__ && window.__TAURI__.core) {
    const updBtn = document.getElementById("btn-update");
    if (updBtn) updBtn.style.display = "inline-block";
  }
  buildSearchIndex();
  renderShelf();
  App.openBook(BOOKS[0].id);

  // Close search on outside click; keyboard shortcuts (Ctrl+K, Esc, Left/Right arrows)
  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrap")) {
      document.getElementById("search-results").style.display = "none";
    }
  });

  window.addEventListener("keydown", e => {
    const inInput = document.activeElement && document.activeElement.tagName === "INPUT";
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const inp = document.getElementById("quick-search");
      inp.focus();
      inp.select();
    } else if (e.key === "Escape") {
      document.getElementById("search-results").style.display = "none";
    } else if (!inInput && e.key === "ArrowLeft") {
      App.flipPage(-1);
    } else if (!inInput && e.key === "ArrowRight") {
      App.flipPage(1);
    }
  });
})();
