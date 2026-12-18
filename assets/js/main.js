/* Signature Window & Door: concept v2 interactions.
   Each behaviour has a stock Elementor Pro equivalent (sticky header with
   scroll effect, Popup for the full-screen menu, Entrance Animations, Motion
   Effects, Carousel widget, Before/After via a small HTML widget, Video
   lightbox), so the production build needs no custom plugin. */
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
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
  });
  $$(".menu a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));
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
      const root = after.getAttribute("src").replace(/shoreline-after-[a-z]+\.jpg$/, "");
      after.src = `${root}shoreline-after-${b.dataset.k}.jpg`;
      before.src = `${root}shoreline-before-${b.dataset.k}.jpg`;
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

  /* Interior page: in-page section nav highlights as you read */
  const links = $$(".toc a");
  if (links.length) {
    const so = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const t = $(a.getAttribute("href")); t && so.observe(t); });
  }
})();

/* Chat placeholder: every "Chat" control opens the same panel (tawk.to in production) */
(function () {
  const panel = document.querySelector(".chat-panel"), bubble = document.querySelector(".chat");
  if (!panel) return;
  const toggle = (open) => { panel.hidden = !open; bubble.setAttribute("aria-expanded", open); };
  document.querySelectorAll("[data-chat]").forEach((b) => b.addEventListener("click", () => toggle(panel.hidden)));
})();
