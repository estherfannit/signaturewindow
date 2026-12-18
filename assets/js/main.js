/* Signature Window & Door: concept v2 interactions.
   Each behaviour has a stock Elementor Pro equivalent (sticky header with
   scroll effect, Popup for the full-screen menu, Entrance Animations, Motion
   Effects, Carousel widget, Before/After via a small HTML widget, Video
   lightbox), so the production build needs no custom plugin. */
/* Stacked sections. A sticky section can't be scrolled to by its own id,
   so each id moves to a plain marker placed just before its section. */
(function () {
  let secs = [...document.querySelectorAll("main > section")];
  secs.forEach((sec) => {
    if (!sec.id) return;
    const m = document.createElement("span");
    m.className = "anchor"; m.id = sec.id; sec.id = "";
    sec.before(m);
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  /* Stacking stops at the section marked data-stack-end: it and everything
     after it scroll normally. The section just before it closes the stack
     (covers the previous one, but is not pinned itself). */
  const all = secs;
  const end = all.findIndex((s) => s.hasAttribute("data-stack-end"));
  if (end > 0) { secs = all.slice(0, end - 1); all[end - 1].classList.add("stack-last"); }
  secs.forEach((s) => s.classList.add("stack"));
  const shades = secs.map((sec) => { const d = document.createElement("i"); d.className = "stack-shade"; d.setAttribute("aria-hidden", "true"); sec.appendChild(d); return d; });
  const tops = () => secs.forEach((sec) => { sec.style.top = Math.min(0, innerHeight - sec.offsetHeight) + "px"; });
  let ticking = false;
  const shade = () => {
    ticking = false;
    for (let i = 0; i < secs.length; i++) {
      const next = all[all.indexOf(secs[i]) + 1]; if (!next) continue;
      const t = next.getBoundingClientRect().top;
      const k = t >= innerHeight ? 0 : Math.min(1, (innerHeight - t) / innerHeight);
      const o = (k * 0.6).toFixed(3);
      if (shades[i].style.opacity !== o) shades[i].style.opacity = o;
    }
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(shade); } };
  tops(); shade();
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", () => { tops(); req(); });
  addEventListener("load", () => { tops(); req(); });
  /* sections whose height changes (images loading, FAQ answers opening) */
  if ("ResizeObserver" in window) { const ro = new ResizeObserver(() => { tops(); req(); }); secs.forEach((x) => ro.observe(x)); }
})();

(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Sticky header after the hero; full-screen menu */
  const header = $(".header");
  const hero = $(".hero, .p-hero");
  const onScroll = () => {
    const limit = hero ? hero.offsetHeight - 120 : 80;
    header.classList.toggle("is-solid", scrollY > limit);
    if (innerWidth > 820) $$("[data-parallax]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const img = el.querySelector("img");
      const off = ((r.top + r.height / 2) - innerHeight / 2) * -0.06;
      if (img) img.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0) scale(1.12)`;
    });
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const burger = $(".burger");
  burger && burger.addEventListener("click", () => {
    const mi = $(".menu-side img[data-src]"); if (mi) { mi.src = mi.dataset.src; mi.removeAttribute("data-src"); }
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
  });
  const closeMenu = () => { document.body.classList.remove("menu-open"); burger && burger.setAttribute("aria-expanded", false); };
  $$(".menu a").forEach((a) => a.addEventListener("click", closeMenu));
  /* Accordion: one heading open at a time */
  $$(".m-head").forEach((h) => h.addEventListener("click", () => {
    const g = h.parentElement, open = !g.classList.contains("open");
    $$(".m-group").forEach((x) => { x.classList.remove("open"); $(".m-head", x).setAttribute("aria-expanded", false); });
    if (open) { g.classList.add("open"); h.setAttribute("aria-expanded", true); }
  }));
  /* Close by clicking the photo or any empty space beside the menu */
  const menu = $(".menu");
  menu && menu.addEventListener("click", (e) => {
    if (e.target.closest(".m-group, .info")) return;
    closeMenu();
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") document.body.classList.remove("menu-open"); });

  /* Reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".rv").forEach((el) => io.observe(el));
  /* Image unveils are checked against the scroll position, not an observer:
     an element clipped to nothing never counts as visible to an observer. */
  const unveils = $$(".unveil");
  const unveil = () => unveils.forEach((el) => {
    if (!el.classList.contains("in") && el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add("in");
  });
  addEventListener("scroll", unveil, { passive: true }); addEventListener("resize", unveil); unveil();

  /* Door carousel with progress bar */
  const car = $("#doorCar");
  if (car) {
    const bar = $(".car-progress i");
    const upd = () => {
      const max = car.scrollWidth - car.clientWidth, w = car.clientWidth / car.scrollWidth;
      bar.style.width = (w * 100) + "%";
      bar.style.left = (max ? (car.scrollLeft / max) * (100 - w * 100) : 0) + "%";
    };
    const cards = $$(".tile", car);
    const focus = () => {
      const mid = car.getBoundingClientRect().left + car.clientWidth / 2;
      let best = cards[0], d = Infinity;
      cards.forEach((t) => { const r = t.getBoundingClientRect(), x = Math.abs(r.left + r.width / 2 - mid); if (x < d) { d = x; best = t; } });
      cards.forEach((t) => t.classList.toggle("is-on", t === best));
    };
    car.addEventListener("scroll", () => { upd(); focus(); }, { passive: true });
    addEventListener("resize", () => { upd(); focus(); }); upd(); focus();
    /* start on the second card so the carousel reads as a carousel */
    if (cards[1] && car.classList.contains("gcar")) car.scrollLeft = cards[1].offsetLeft - (car.clientWidth - cards[1].offsetWidth) / 2;
    $$("[data-car]").forEach((b) => b.addEventListener("click", () =>
      car.scrollBy({ left: (b.dataset.car === "next" ? 1 : -1) * (cards[0].offsetWidth + 22), behavior: "smooth" })));
  }

  /* Before / after slider with room tabs */
  const ba = $("#ba");
  if (ba) {
    const before = $(".ba-before", ba), handle = $(".ba-handle", ba), after = $(".ba-after", ba);
    const set = (x) => {
      const r = ba.getBoundingClientRect(), p = Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100));
      before.style.clipPath = `inset(0 ${100 - p}% 0 0)`; handle.style.left = p + "%";
    };
    let drag = false;
    ba.addEventListener("pointerdown", (e) => { drag = true; set(e.clientX); ba.setPointerCapture(e.pointerId); });
    ba.addEventListener("pointermove", (e) => drag && set(e.clientX));
    ba.addEventListener("pointerup", () => (drag = false));
    $$("#baTabs button").forEach((b) => b.addEventListener("click", () => {
      $$("#baTabs button").forEach((x) => x.classList.toggle("on", x === b));
      const root = after.getAttribute("src").replace(/shoreline-after-[a-z]+\.webp$/, "");
      after.src = `${root}shoreline-after-${b.dataset.k}.webp`;
      before.src = `${root}shoreline-before-${b.dataset.k}.webp`;
    }));
  }

  /* Film lightbox */
  const modal = $("#film");
  if (modal) {
    const v = $("video", modal), close = () => { modal.hidden = true; v.pause(); };
    $$("[data-film]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); modal.hidden = false; v.play().catch(() => {}); }));
    $(".film-close", modal).addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });
  }

  /* Interior page: in-page section nav highlights as you read
     (reads the plain anchor markers, which never stick) */
  const links = $$(".toc a");
  if (links.length) {
    const marks = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const onToc = () => {
      let cur = marks[0];
      marks.forEach((m) => { if (m.getBoundingClientRect().top < innerHeight * 0.45) cur = m; });
      links.forEach((a) => a.classList.toggle("on", !!cur && a.getAttribute("href") === "#" + cur.id));
    };
    addEventListener("scroll", onToc, { passive: true }); onToc();
  }
})();

/* Chat placeholder: every "Chat" control opens the same panel (tawk.to in production) */
(function () {
  const panel = document.querySelector(".chat-panel"), bubble = document.querySelector(".chat");
  if (!panel) return;
  const toggle = (open) => { panel.hidden = !open; bubble.setAttribute("aria-expanded", open); };
  document.querySelectorAll("[data-chat]").forEach((b) => b.addEventListener("click", () => toggle(panel.hidden)));
})();

/* Dolly gallery: photos stacked in depth, flown through on scroll */
(function () {
  const sec = document.querySelector(".dolly");
  if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cards = [...sec.querySelectorAll(".dolly-card")], bar = sec.querySelector(".dolly-bar i");
  const n = cards.length, GAP = 900, FAR = 2600, NEAR = 520;
  let ticking = false;
  const draw = () => {
    ticking = false;
    const r = sec.getBoundingClientRect(), run = sec.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / run));
    const cam = -FAR * 0.55 + p * ((n - 1) * GAP + FAR * 0.55 + NEAR);
    const wide = innerWidth > 820, xOff = wide ? 30 : 12;
    cards.forEach((c, i) => {
      const left = c.classList.contains("is-left");
      const z = -i * GAP + cam;
      let o;
      if (z < -FAR) o = 0;
      else if (z < 0) o = Math.pow((z + FAR) / FAR, 1.4);
      else if (z < NEAR) o = 1 - Math.pow(z / NEAR, 1.2);
      else o = 0;
      const push = z > 0 ? (z / NEAR) * 10 : 0;
      /* keep each photo in its lane: offset the pull of perspective toward the centre */
      const lane = z < 0 ? 1 + (-z / 1100) * (wide ? 0.85 : 0.4) : 1;
      const x = (left ? -1 : 1) * (xOff * lane + push);
      const y = left ? -4 : 4;
      c.style.transform = `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, ${z.toFixed(0)}px) rotateY(${left ? 6 : -6}deg)`;
      c.style.opacity = o.toFixed(3);
      c.style.zIndex = String(z < -500 ? 0 : 1000 + Math.round(z));
    });
    if (bar) bar.style.width = (p * 100).toFixed(1) + "%";
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); draw();
})();

/* Background videos start only after the page has loaded (the poster shows
   until then), in a lighter 540p file on phones, and only when on screen. */
(function () {
  const vids = [...document.querySelectorAll("video[data-src]")];
  if (!vids.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
  if (still) return;
  const start = (v) => {
    if (v.dataset.on) return; v.dataset.on = "1";
    v.src = innerWidth <= 820 && v.dataset.srcSm ? v.dataset.srcSm : v.dataset.src;
    v.play().catch(() => {});
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) start(e.target); else if (e.target.dataset.on) e.target.pause();
    if (e.isIntersecting && e.target.paused && e.target.dataset.on) e.target.play().catch(() => {});
  }), { rootMargin: "200px 0px" });
  const go = () => vids.forEach((v) => io.observe(v));
  if (document.readyState === "complete") go(); else addEventListener("load", go);
})();
