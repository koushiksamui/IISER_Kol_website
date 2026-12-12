/* IISER Kolkata redesign interactions.
   Specs live in DESIGN.md. No framework. Safe to load on every page. */
(function () {
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu]");
  const searchToggle = document.querySelector("[data-search-open]");
  const searchOverlay = document.querySelector("[data-search]");
  const searchInput = document.querySelector("[data-search-input]");
  const searchResults = document.querySelector("[data-search-results]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SEARCH = [
    ["Home", "index.html", "Pages"],
    ["About the institute", "about.html", "About"],
    ["Mission and vision", "about.html#mission", "About"],
    ["Director's message", "about.html#director", "About"],
    ["Leadership", "about.html#leadership", "About"],
    ["Campus and visit", "about.html#visit", "About"],
    ["Timeline", "about.html#timeline", "About"],
    ["Gallery", "about.html#gallery", "About"],
    ["Academic programmes", "academics.html", "Academic"],
    ["BS–MS dual degree", "academics.html#bsms", "Academic"],
    ["MS and MS by Research", "academics.html#ms", "Academic"],
    ["Integrated PhD", "academics.html#iphd", "Academic"],
    ["PhD", "academics.html#phd", "Academic"],
    ["Research", "research.html", "Research"],
    ["Departments", "research.html#departments", "Research"],
    ["Centres of excellence", "research.html#centres", "Research"],
    ["CESSI space sciences", "research.html#cessi", "Research"],
    ["Research facilities", "research.html#facilities", "Research"],
    ["Projects and patents", "research.html#output", "Research"],
    ["Faculty explorer", "research.html#faculty", "Research"],
    ["Design system", "design-system.html", "Prototype"],
    ["Apply", "https://apply.iiserkol.ac.in/", "Portals"],
    ["Academic office", "https://academic.iiserkol.ac.in/", "Portals"],
    ["Event calendar", "https://calendar.iiserkol.ac.in/", "Portals"],
    ["Samarth", "https://iiserkol.samarth.ac.in/", "Portals"],
    ["Help desk", "https://helpdesk.iiserkol.ac.in/", "Portals"]
  ];

  function pageName() {
    const parts = location.pathname.split("/");
    const last = parts[parts.length - 1];
    return last || "index.html";
  }

  document.querySelectorAll("[data-nav]").forEach((item) => {
    if (item.dataset.nav === pageName()) item.classList.add("is-current");
  });

  function onScroll() {
    if (!header) return;
    const solid = window.scrollY > 24 || document.body.classList.contains("menu-lock");
    header.classList.toggle("is-solid", solid || !document.body.classList.contains("home"));
    const bar = document.querySelector(".scroll-progress");
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
  }
  if (header && !document.body.classList.contains("home")) header.classList.add("is-solid");
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeMeges(except) {
    document.querySelectorAll(".has-mega.is-open").forEach((item) => {
      if (item === except) return;
      item.classList.remove("is-open");
      const btn = item.querySelector(".nav-link");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  document.querySelectorAll(".has-mega").forEach((item) => {
    const btn = item.querySelector(".nav-link");
    if (!btn) return;
    let timer;
    btn.addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      closeMeges(open ? item : null);
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    item.addEventListener("mouseenter", () => {
      if (window.innerWidth < 1100) return;
      clearTimeout(timer);
      closeMeges(item);
      item.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    });
    item.addEventListener("mouseleave", () => {
      if (window.innerWidth < 1100) return;
      timer = setTimeout(() => {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }, 140);
    });
  });

  function setMenu(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle("is-menu-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
    document.body.classList.toggle("menu-lock", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) header.classList.add("is-solid");
  }
  if (menuToggle) {
    menuToggle.addEventListener("click", () => setMenu(!header.classList.contains("is-menu-open")));
  }

  function setSearch(open) {
    if (!searchOverlay) return;
    searchOverlay.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      setMenu(false);
      renderSearch("");
      window.setTimeout(() => searchInput && searchInput.focus(), 20);
    }
  }
  if (searchToggle) searchToggle.addEventListener("click", () => setSearch(true));
  document.querySelectorAll("[data-search-close]").forEach((btn) => {
    btn.addEventListener("click", () => setSearch(false));
  });
  if (searchOverlay) {
    searchOverlay.addEventListener("click", (event) => {
      if (event.target === searchOverlay) setSearch(false);
    });
  }

  function renderSearch(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const items = SEARCH.filter((row) => !q || (row[0] + " " + row[2]).toLowerCase().includes(q)).slice(0, 8);
    searchResults.innerHTML = "";
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "search-hint";
      empty.textContent = "Nothing matches. Try programmes, centres, admissions, or campus.";
      searchResults.appendChild(empty);
      return;
    }
    items.forEach((row, index) => {
      const link = document.createElement("a");
      link.href = row[1];
      if (/^https?:/.test(row[1])) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.innerHTML = "<span></span><small></small>";
      link.querySelector("span").textContent = row[0];
      link.querySelector("small").textContent = row[2];
      if (index === 0) link.classList.add("is-active");
      searchResults.appendChild(link);
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", () => renderSearch(searchInput.value));
    searchInput.addEventListener("keydown", (event) => {
      const links = [...searchResults.querySelectorAll("a")];
      const current = searchResults.querySelector("a.is-active");
      const index = links.indexOf(current);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const next = event.key === "ArrowDown" ? Math.min(links.length - 1, index + 1) : Math.max(0, index - 1);
        links.forEach((link) => link.classList.remove("is-active"));
        if (links[next]) links[next].classList.add("is-active");
      }
      if (event.key === "Enter" && current) {
        event.preventDefault();
        current.click();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setSearch(false);
      setMenu(false);
      closeMeges(null);
      closeLightbox();
    }
    if (event.key === "/" && document.activeElement && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      event.preventDefault();
      setSearch(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".has-mega") && window.innerWidth >= 1100) closeMeges(null);
  });

  const hero = document.querySelector("[data-hero]");
  if (hero) {
    const slides = [...hero.querySelectorAll(".slide")];
    const dots = [...hero.querySelectorAll("[data-dot]")];
    const status = hero.querySelector("[data-hero-status]");
    let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains("is-active")));
    let timer;

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const on = i === index;
        slide.classList.toggle("is-active", on);
        slide.setAttribute("aria-hidden", on ? "false" : "true");
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-selected", i === index ? "true" : "false"));
      if (status) status.textContent = "Slide " + (index + 1) + " of " + slides.length;
    }
    function stop() { clearInterval(timer); }
    function play() {
      stop();
      if (reduced) return;
      timer = setInterval(() => show(index + 1), 7000);
    }
    hero.querySelector("[data-next]")?.addEventListener("click", () => { show(index + 1); play(); });
    hero.querySelector("[data-prev]")?.addEventListener("click", () => { show(index - 1); play(); });
    dots.forEach((dot) => dot.addEventListener("click", () => { show(Number(dot.dataset.dot)); play(); }));
    const pause = hero.querySelector("[data-pause]");
    if (pause) {
      pause.addEventListener("click", () => {
        const paused = pause.getAttribute("aria-pressed") === "true";
        pause.setAttribute("aria-pressed", paused ? "false" : "true");
        pause.querySelector(".sr-only").textContent = paused ? "Pause carousel" : "Play carousel";
        if (paused) play();
        else stop();
      });
    }
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", play);
    let startX = 0;
    hero.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", (event) => {
      const dx = event.changedTouches[0].clientX - startX;
      if (Math.abs(dx) < 40) return;
      show(index + (dx < 0 ? 1 : -1));
      play();
    });
    document.addEventListener("keydown", (event) => {
      if (!hero.matches(":hover") && document.activeElement !== document.body) return;
      if (event.key === "ArrowRight") show(index + 1);
      if (event.key === "ArrowLeft") show(index - 1);
    });
    show(index);
    play();
  }

  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && !reduced && "IntersectionObserver" in window) {
    const animate = (el) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 900);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-IN");
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const seen = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || seen.has(entry.target)) return;
        seen.add(entry.target);
        animate(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => observer.observe(el));
  } else {
    counters.forEach((el) => {
      el.textContent = Number(el.dataset.count).toLocaleString("en-IN");
    });
  }

  document.querySelectorAll("[data-tabs]").forEach((widget) => {
    const tabs = [...widget.querySelectorAll("[role='tab']")];
    const panels = [...widget.querySelectorAll("[role='tabpanel']")];
    function select(id) {
      tabs.forEach((tab) => {
        const on = tab.getAttribute("aria-controls") === id;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel) => { panel.hidden = panel.id !== id; });
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab.getAttribute("aria-controls")));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const dir = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
        const next = tabs[(index + dir + tabs.length) % tabs.length];
        next.focus();
        select(next.getAttribute("aria-controls"));
      });
    });
    const first = tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0];
    if (first) select(first.getAttribute("aria-controls"));
  });

  document.querySelectorAll("[data-filter]").forEach((bar) => {
    const group = document.querySelector(bar.dataset.filter);
    if (!group) return;
    const cards = [...group.querySelectorAll("[data-tags]")];
    const query = document.querySelector(bar.dataset.query || "");
    let current = "all";
    function apply() {
      const q = query ? query.value.trim().toLowerCase() : "";
      cards.forEach((card) => {
        const tags = card.dataset.tags.toLowerCase();
        const text = card.textContent.toLowerCase();
        const tagOk = current === "all" || tags.split(/\s+/).includes(current);
        const textOk = !q || text.includes(q) || tags.includes(q);
        card.hidden = !(tagOk && textOk);
      });
      let empty = group.querySelector("[data-empty]");
      if (!empty) {
        empty = document.createElement("p");
        empty.dataset.empty = "true";
        empty.className = "muted";
        empty.textContent = "No one in this view.";
        group.appendChild(empty);
      }
      empty.hidden = cards.some((card) => !card.hidden);
    }
    bar.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        current = button.dataset.tag || "all";
        bar.querySelectorAll("button").forEach((item) => item.setAttribute("aria-pressed", item === button ? "true" : "false"));
        apply();
      });
    });
    if (query) query.addEventListener("input", apply);
  });

  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  const lightboxCaption = lightbox ? lightbox.querySelector("figcaption") : null;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = button.dataset.gallery;
      lightboxImg.alt = button.dataset.alt || "";
      if (lightboxCaption) lightboxCaption.textContent = button.dataset.alt || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightbox.querySelector("[data-lightbox-close]")?.focus();
    });
  });
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    lightbox.querySelector("[data-lightbox-close]")?.addEventListener("click", closeLightbox);
  }

  const textRoot = document.documentElement;
  let stored = "md";
  try { stored = localStorage.getItem("iiser-text") || "md"; } catch (err) { stored = "md"; }
  function setText(size) {
    textRoot.dataset.text = size;
    try { localStorage.setItem("iiser-text", size); } catch (err) { /* private mode */ }
    document.querySelectorAll("[data-text-size]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.textSize === size ? "true" : "false");
    });
  }
  setText(["sm", "md", "lg"].includes(stored) ? stored : "md");
  document.querySelectorAll("[data-text-size]").forEach((button) => {
    button.addEventListener("click", () => setText(button.dataset.textSize));
  });

  let contrast = "normal";
  try { contrast = localStorage.getItem("iiser-contrast") || "normal"; } catch (err) { contrast = "normal"; }
  function setContrast(mode) {
    textRoot.dataset.contrast = mode;
    try { localStorage.setItem("iiser-contrast", mode); } catch (err) { /* private mode */ }
    document.querySelectorAll("[data-contrast]").forEach((button) => {
      button.setAttribute("aria-pressed", mode === "high" ? "true" : "false");
    });
  }
  setContrast(contrast === "high" ? "high" : "normal");
  document.querySelectorAll("[data-contrast]").forEach((button) => {
    button.addEventListener("click", () => {
      setContrast(textRoot.dataset.contrast === "high" ? "normal" : "high");
    });
  });

  const subnav = document.querySelector("[data-subnav]");
  if (subnav) {
    const links = [...subnav.querySelectorAll("a")];
    const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id));
        });
      }, { rootMargin: "-40% 0px -50% 0px" });
      sections.forEach((section) => spy.observe(section));
    }
  }

  const toTop = document.querySelector("[data-to-top]");
  if (toTop) {
    const toggleTop = () => { toTop.hidden = window.scrollY < 420; };
    toggleTop();
    window.addEventListener("scroll", toggleTop, { passive: true });
    toTop.addEventListener("click", () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }
})();
