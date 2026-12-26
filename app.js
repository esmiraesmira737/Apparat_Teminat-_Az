(function () {
  const DATA = window.CURRICULUM_DATA;
  const DIAGRAMS = window.DIAGRAMS;

  // ---------- Icon Helpers ----------
  function getIconSvg(name) {
    const icons = {
      server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
      database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
      layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      laptop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16a1 1 0 0 1 1 1v10H3V6a1 1 0 0 1 1-1z"/><path d="M2 16h20l-1.5 3h-17z"/></svg>`,
      cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
      activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
      binary: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="6" rx="1"/><rect x="14" y="14" width="4" height="6" rx="1"/><path d="M16 4v6M8 14v6"/></svg>`,
      shuffle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
      globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
      input: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
      output: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
      io: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`
    };
    return icons[name] || icons.cpu;
  }

  // Wrap known abbreviations with interactive tooltip spans
  function enrichAbbreviations(text) {
    if (!text) return "";
    const keys = Object.keys(DATA.abbreviations).sort((a, b) => b.length - a.length);
    const regex = new RegExp(`\\b(${keys.join("|")})\\b`, "g");
    return text.replace(regex, (match) => `<span class="abbr-tip" data-abbr="${match}">${match}</span>`);
  }

  // ---------- Theme & Navigation ----------
  function initTheme() {
    const saved = localStorage.getItem("aparat_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);

    document.getElementById("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("aparat_theme", next);
    });
  }

  function initNavigation() {
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const progressBar = document.getElementById("scrollProgressBar");

    mobileBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    const sections = Array.from(document.querySelectorAll("main > section"));
    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = pct + "%";

      let activeId = sections[0]?.id;
      const offset = 130;
      for (const sec of sections) {
        if (window.scrollY + offset >= sec.offsetTop) {
          activeId = sec.id;
        }
      }
      links.forEach((l) => {
        l.classList.toggle("active", l.dataset.section === activeId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- Global Tooltip ----------
  function initTooltips() {
    const tooltip = document.getElementById("globalTooltip");
    let activeTarget = null;

    document.addEventListener("mouseover", (e) => {
      const el = e.target.closest(".abbr-tip");
      if (!el) return;
      const abbr = el.dataset.abbr;
      const desc = DATA.abbreviations[abbr];
      if (!desc) return;
      activeTarget = el;
      tooltip.innerHTML = `<strong>${abbr}:</strong> ${desc}`;
      tooltip.classList.remove("hidden");
      positionTooltip(el);
    });

    document.addEventListener("mouseout", (e) => {
      if (activeTarget && !e.target.closest(".abbr-tip")) {
        tooltip.classList.add("hidden");
        activeTarget = null;
      } else if (e.target.closest(".abbr-tip") && (!e.relatedTarget || !e.relatedTarget.closest(".abbr-tip"))) {
        tooltip.classList.add("hidden");
        activeTarget = null;
      }
    });

    function positionTooltip(el) {
      const rect = el.getBoundingClientRect();
      const top = Math.max(10, rect.top - tooltip.offsetHeight - 8);
      const left = Math.min(window.innerWidth - tooltip.offsetWidth - 12, Math.max(12, rect.left));
      tooltip.style.top = `${top}px`;
      tooltip.style.left = `${left}px`;
    }
  }

  // ---------- 1. Von Neumann Diagram ----------
  function initVonNeumann() {
    const container = document.getElementById("vonNeumannDiagramContainer");
    const inspector = document.getElementById("vonNeumannInspector");

    DIAGRAMS.renderVonNeumann(container, (nodeKey) => {
      const info = DATA.vonNeumannNodes[nodeKey];
      if (!info) return;
      inspector.innerHTML = `
        <div class="inspector-title">${info.title}</div>
        <p class="inspector-desc">${enrichAbbreviations(info.desc)}</p>
      `;
    });
  }

  // ---------- 2. Classification ----------
  function initClassification() {
    const tabs = document.querySelectorAll("#classificationTabs .pill-tab");
    const grid = document.getElementById("classificationGrid");

    function render(cat) {
      const items = DATA.classification[cat] || [];
      grid.innerHTML = items.map((item) => `
        <article class="info-card">
          <div class="info-card-top">
            <div class="card-icon-badge">${getIconSvg(item.icon)}</div>
            <span class="tag tag-${item.badgeType}">${item.badge}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="muted-text small">${enrichAbbreviations(item.desc)}</p>
          <ul class="meta-list">
            ${item.bullets.map((b) => `<li>${enrichAbbreviations(b)}</li>`).join("")}
          </ul>
          <div class="photo-placeholder">
            ${getIconSvg("image")}
            <span>${item.caption}</span>
          </div>
        </article>
      `).join("");
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        render(tab.dataset.cat);
      });
    });

    render("size");
  }

  // ---------- 3. Motherboard, Accordions & Memory ----------
  function initSystemUnit() {
    const mbContainer = document.getElementById("motherboardDiagramContainer");
    const mbTitle = document.getElementById("mbPartTitle");
    const mbDesc = document.getElementById("mbPartDesc");
    const mbFacts = document.getElementById("mbPartFacts");

    DIAGRAMS.renderMotherboard(mbContainer, (partKey) => {
      const part = DATA.motherboardParts[partKey];
      if (!part) return;
      mbTitle.textContent = part.title;
      mbDesc.innerHTML = enrichAbbreviations(part.desc);
      mbFacts.innerHTML = part.facts.map((f) => `<li>${enrichAbbreviations(f)}</li>`).join("");
    });

    // Accordions
    const accContainer = document.getElementById("internalHardwareAccordions");
    accContainer.innerHTML = DATA.internalAccordions.map((acc, idx) => `
      <div class="accordion-item ${idx === 0 ? "open" : ""}">
        <button class="accordion-trigger" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
          <div class="accordion-title-group">
            <span class="tag tag-info">${acc.tag}</span>
            <div>
              <h4>${acc.title}</h4>
              <span class="muted-text small">${acc.summary}</span>
            </div>
          </div>
          <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <div class="accordion-body">
          <div class="accordion-grid">
            <div class="subparts-grid">
              ${acc.subparts.map((sp) => `
                <div class="subpart-box">
                  <strong>${sp.name}</strong>
                  <p>${enrichAbbreviations(sp.detail)}</p>
                </div>
              `).join("")}
            </div>
            <div class="photo-placeholder" style="align-self:start; margin-top:0.85rem;">
              ${getIconSvg("image")}
              <span>${acc.photoCaption}</span>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    accContainer.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    // Memory Pyramid
    const pyrContainer = document.getElementById("memoryPyramidContainer");
    const pyrInfo = document.getElementById("memoryPyramidInfo");
    const tierDetails = {
      registr: "<strong>Registr yaddaş:</strong> CPU daxilində yerləşir. Ən yüksək sürətə, lakin ən kiçik həcmə (bir neçə bayt) malikdir. Enerjidən asılıdır.",
      cache: "<strong>Keş yaddaş (L1, L2, L3):</strong> Statik RAM (SRAM) texnologiyalıdır. CPU ilə RAM arasındakı sürət fərqini azaldır. Enerjidən asılıdır.",
      ram: "<strong>RAM (Əməli yaddaş):</strong> Aktiv proqramları və verilənləri saxlayır. Enerjidən asılıdır (kompüter söndükdə silinir).",
      rom: "<strong>ROM / CMOS:</strong> Enerjidən asılı deyil. ROM-da BIOS/UEFI, CMOS-da isə batareya hesabına tarix-saat və konfiqurasiya saxlanır.",
      external: "<strong>Xarici Yaddaş (SSD, HDD, Optik):</strong> Enerjidən asılı deyil, böyük həcmlidir (GB/TB), lakin daxili yaddaşa nisbətən yavaşdır."
    };

    DIAGRAMS.renderMemoryPyramid(pyrContainer, (tier) => {
      pyrInfo.innerHTML = enrichAbbreviations(tierDetails[tier] || "");
    });

    // Memory Table
    const tbody = document.getElementById("memoryTableBody");
    const filterBtns = document.querySelectorAll("#memoryFilterBtns .mini-btn");

    function renderMemTable(filter) {
      const rows = DATA.memoryTable.filter((m) => {
        if (filter === "internal") return m.category === "internal";
        if (filter === "external") return m.category === "external";
        if (filter === "volatile") return m.volatile === true;
        if (filter === "nonvolatile") return m.volatile === false;
        return true;
      });

      tbody.innerHTML = rows.map((m) => `
        <tr>
          <td><strong>${enrichAbbreviations(m.name)}</strong></td>
          <td>${m.typeLabel}</td>
          <td>
            <span class="tag ${m.volatile ? "tag-danger" : "tag-success"}">${m.volatileLabel}</span>
          </td>
          <td>${m.speed}</td>
          <td>${m.capacity}</td>
          <td>${enrichAbbreviations(m.purpose)}</td>
        </tr>
      `).join("");
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderMemTable(btn.dataset.mem);
      });
    });

    renderMemTable("all");
  }

  // ---------- 4. Peripherals ----------
  function initPeripherals() {
    const all = DATA.peripherals;
    document.getElementById("countAll").textContent = all.length;
    document.getElementById("countInput").textContent = all.filter((p) => p.type === "input").length;
    document.getElementById("countOutput").textContent = all.filter((p) => p.type === "output").length;
    document.getElementById("countIO").textContent = all.filter((p) => p.type === "io").length;

    const tabs = document.querySelectorAll("#peripheralTabs .pill-tab");
    const grid = document.getElementById("peripheralGrid");

    function render(ptype) {
      const items = ptype === "all" ? all : all.filter((p) => p.type === ptype);
      grid.innerHTML = items.map((p) => {
        const badgeClass = p.type === "input" ? "tag-success" : p.type === "output" ? "tag-warning" : "tag-accent";
        return `
          <article class="info-card">
            <div class="info-card-top">
              <div class="card-icon-badge">${getIconSvg(p.type)}</div>
              <span class="tag ${badgeClass}">${p.typeLabel}</span>
            </div>
            <h3>${p.name}</h3>
            <p class="small"><strong>Təyinatı:</strong> ${enrichAbbreviations(p.purpose)}</p>
            <div class="spec-chip-row">
              ${p.specs.map((s) => `<span class="spec-chip">${enrichAbbreviations(s)}</span>`).join("")}
            </div>
            <p class="muted-text small"><strong>İş prinsipi:</strong> ${enrichAbbreviations(p.principle)}</p>
            <div class="photo-placeholder">
              ${getIconSvg("image")}
              <span>${p.caption}</span>
            </div>
          </article>
        `;
      }).join("");
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        render(tab.dataset.ptype);
      });
    });

    render("all");
  }

  // ---------- 5. DİM Quiz Simulator ----------
  function initQuiz() {
    const questions = DATA.quizQuestions;
    const container = document.getElementById("quizContainer");
    const answeredEl = document.getElementById("quizAnsweredCount");
    const progressFill = document.getElementById("quizProgressFill");
    const scoreBanner = document.getElementById("quizScoreBanner");

    let userAnswers = {};
    let submitted = false;

    function updateProgress() {
      let answeredCount = 0;
      questions.forEach((q) => {
        if (q.type === "mcq" && userAnswers[q.id] !== undefined) {
          answeredCount++;
        } else if (q.type === "matching") {
          const ansObj = userAnswers[q.id] || {};
          if (Object.keys(ansObj).length === q.pairs.length) answeredCount++;
        }
      });
      answeredEl.textContent = `Cavablandırılıb: ${answeredCount} / ${questions.length}`;
      progressFill.style.width = `${(answeredCount / questions.length) * 100}%`;
    }

    function renderQuiz() {
      container.innerHTML = questions.map((q, idx) => {
        let statusClass = "";
        let isCorrect = false;

        if (submitted) {
          if (q.type === "mcq") {
            isCorrect = userAnswers[q.id] === q.correct;
          } else {
            const ansObj = userAnswers[q.id] || {};
            isCorrect = q.pairs.every((p, pi) => ansObj[pi] === p.right);
          }
          statusClass = isCorrect ? "correct" : "incorrect";
        }

        let bodyHtml = "";
        if (q.type === "mcq") {
          bodyHtml = `
            <div class="quiz-options">
              ${q.options.map((opt, oi) => {
                const isSelected = userAnswers[q.id] === oi;
                let optClass = isSelected ? "selected" : "";
                if (submitted) {
                  if (oi === q.correct) optClass = "opt-correct";
                  else if (isSelected && oi !== q.correct) optClass = "opt-wrong";
                }
                return `
                  <label class="quiz-option ${optClass}">
                    <input type="radio" name="q_${q.id}" value="${oi}" ${isSelected ? "checked" : ""} ${submitted ? "disabled" : ""} />
                    <span>${String.fromCharCode(65 + oi)}) ${opt}</span>
                  </label>
                `;
              }).join("")}
            </div>
          `;
        } else {
          const ansObj = userAnswers[q.id] || {};
          bodyHtml = `
            <div class="matching-grid">
              ${q.pairs.map((p, pi) => `
                <div class="matching-row">
                  <span><strong>${p.left}</strong></span>
                  <select class="matching-select" data-qid="${q.id}" data-pi="${pi}" ${submitted ? "disabled" : ""}>
                    <option value="">-- Uyğun variantı seçin --</option>
                    ${q.options.map((opt) => `
                      <option value="${opt}" ${ansObj[pi] === opt ? "selected" : ""}>${opt}</option>
                    `).join("")}
                  </select>
                </div>
              `).join("")}
            </div>
          `;
        }

        return `
          <div class="quiz-card ${statusClass}" id="quiz-card-${q.id}">
            <div class="quiz-q-header">
              <div class="quiz-q-title">${idx + 1}. ${q.question}</div>
              <span class="tag tag-info">${q.topic}</span>
            </div>
            ${bodyHtml}
            ${submitted ? `
              <div class="quiz-explanation">
                <strong>${isCorrect ? "✓ Doğrudur!" : "✗ Yanlışdır."} İzah:</strong> ${q.explanation}
              </div>
            ` : ""}
          </div>
        `;
      }).join("");

      // Attach listeners
      container.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.addEventListener("change", (e) => {
          const qid = Number(e.target.name.replace("q_", ""));
          userAnswers[qid] = Number(e.target.value);
          updateProgress();
          renderQuiz();
        });
      });

      container.querySelectorAll(".matching-select").forEach((sel) => {
        sel.addEventListener("change", (e) => {
          const qid = Number(e.target.dataset.qid);
          const pi = Number(e.target.dataset.pi);
          if (!userAnswers[qid]) userAnswers[qid] = {};
          if (e.target.value) userAnswers[qid][pi] = e.target.value;
          else delete userAnswers[qid][pi];
          updateProgress();
        });
      });
    }

    function submitQuiz() {
      submitted = true;
      let score = 0;
      questions.forEach((q) => {
        if (q.type === "mcq") {
          if (userAnswers[q.id] === q.correct) score++;
        } else {
          const ansObj = userAnswers[q.id] || {};
          if (q.pairs.every((p, pi) => ansObj[pi] === p.right)) score++;
        }
      });

      const pct = Math.round((score / questions.length) * 100);
      let msg = "Mövzunu bir daha təkrarlamağınız tövsiyə olunur.";
      if (pct >= 85) msg = "Əla nəticə! DİM imtahanına tam hazırsınız.";
      else if (pct >= 65) msg = "Yaxşı nəticə! Səhv etdiyiniz sualların izahını nəzərdən keçirin.";

      scoreBanner.classList.remove("hidden");
      scoreBanner.innerHTML = `
        <div>
          <strong>İmtahan Nəticəniz: ${score} / ${questions.length} (${pct}%)</strong>
          <p class="small" style="margin:0.2rem 0 0;">${msg}</p>
        </div>
        <span class="tag ${pct >= 70 ? "tag-success" : "tag-warning"}">${pct >= 70 ? "Uğurlu" : "Təkrar Lazımdır"}</span>
      `;

      renderQuiz();
      scoreBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function resetQuiz() {
      userAnswers = {};
      submitted = false;
      scoreBanner.classList.add("hidden");
      updateProgress();
      renderQuiz();
    }

    document.getElementById("submitQuizBtn").addEventListener("click", submitQuiz);
    document.getElementById("submitQuizBtnBottom").addEventListener("click", submitQuiz);
    document.getElementById("resetQuizBtn").addEventListener("click", resetQuiz);
    document.getElementById("resetQuizBtnBottom").addEventListener("click", resetQuiz);

    updateProgress();
    renderQuiz();
  }

  // ---------- 6. Glossary & Golden Rules ----------
  function initGlossaryAndRules() {
    const searchInput = document.getElementById("glossarySearchInput");
    const resultsEl = document.getElementById("glossaryResults");
    const countTag = document.getElementById("glossaryCountTag");
    const rulesEl = document.getElementById("goldenRulesList");

    function renderGlossary(query) {
      const q = (query || "").trim().toLowerCase();
      const filtered = DATA.glossary.filter(
        (item) =>
          item.term.toLowerCase().includes(q) ||
          item.def.toLowerCase().includes(q) ||
          item.cat.toLowerCase().includes(q)
      );

      countTag.textContent = `${filtered.length} termin`;
      if (filtered.length === 0) {
        resultsEl.innerHTML = `<p class="muted-text small">Axtarışa uyğun termin tapılmadı.</p>`;
        return;
      }

      resultsEl.innerHTML = filtered.map((item) => `
        <div class="glossary-item">
          <div class="glossary-item-head">
            <strong>${item.term}</strong>
            <span class="tag tag-info">${item.cat}</span>
          </div>
          <p>${enrichAbbreviations(item.def)}</p>
        </div>
      `).join("");
    }

    searchInput.addEventListener("input", (e) => renderGlossary(e.target.value));
    renderGlossary("");

    rulesEl.innerHTML = DATA.goldenRules.map((rule) => `
      <div class="golden-rule-item">
        <strong>${rule.title}</strong>
        <p>${enrichAbbreviations(rule.text)}</p>
      </div>
    `).join("");
  }

  // ---------- Bootstrap ----------
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    initTooltips();
    initVonNeumann();
    initClassification();
    initSystemUnit();
    initPeripherals();
    initQuiz();
    initGlossaryAndRules();
  });
})();
