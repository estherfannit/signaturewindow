/* Signature Window & Door — concept interactions.
   Everything here maps to stock Elementor Pro features (Motion Effects,
   Sticky header, Entrance animations, Counter widget, Form widget multi-step),
   so the production build needs no custom plugin. */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Header goes solid after the hero */
  const header = $(".header");
  const onScroll = () => {
    if (header && header.classList.contains("header--overlay")) {
      header.classList.toggle("is-solid", window.scrollY > 60);
    }
    if (innerWidth < 760) return;
    // Parallax
    $$("[data-parallax]").forEach((el) => {
      const r = el.getBoundingClientRect();
      const speed = parseFloat(el.dataset.parallax) || 0.1;
      const off = (r.top + r.height / 2 - innerHeight / 2) * speed;
      el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Reveal on scroll */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  $$(".reveal, .clip").forEach((el) => io.observe(el));

  /* Counters */
  const co = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, to = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toFixed(dec) + (el.dataset.suffix || "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    co.unobserve(el);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => co.observe(el));

  /* Horizontal project scroller */
  $$("[data-scroll]").forEach((btn) => btn.addEventListener("click", () => {
    const track = $(btn.dataset.target);
    track.scrollBy({ left: (btn.dataset.scroll === "next" ? 1 : -1) * track.clientWidth * 0.7, behavior: "smooth" });
  }));

  /* Office hours: phones answered Mon–Fri 8–5 Pacific. After hours, steer to calendar/form. */
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
  const open = now.getDay() >= 1 && now.getDay() <= 5 && now.getHours() >= 8 && now.getHours() < 17;
  $$("[data-hours-status]").forEach((el) => {
    el.classList.toggle("closed", !open);
    el.textContent = open
      ? "Our team is in the office now, Mon–Fri 8 AM–5 PM"
      : "We're out of the office. Book online anytime and we'll confirm first thing";
  });
  $$("[data-after-hours]").forEach((el) => { if (!open) el.textContent = el.dataset.afterHours; });

  /* 3-step booking (production: Elementor multi-step form → booking tool → MarketSharp lead) */
  const booker = $("#booker");
  if (booker) {
    let step = 0;
    const steps = $$(".bstep", booker), bars = $$(".booker-progress span", booker);
    const go = (n) => {
      step = n;
      steps.forEach((s, i) => s.classList.toggle("on", i === n));
      bars.forEach((b, i) => b.classList.toggle("on", i <= n));
    };
    // build next 5 weekdays
    const days = $(".days", booker);
    if (days) {
      const d = new Date(); let added = 0;
      while (added < 5) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() === 0) continue;
        const b = document.createElement("button");
        b.type = "button"; b.className = "day" + (added === 0 ? " sel" : "");
        b.innerHTML = `${d.toLocaleDateString("en-US", { weekday: "short" })}<b>${d.getDate()}</b>${d.toLocaleDateString("en-US", { month: "short" })}`;
        days.appendChild(b); added++;
      }
    }
    booker.addEventListener("click", (e) => {
      const c = e.target.closest(".choice, .day");
      if (c) {
        $$(c.classList.contains("day") ? ".day" : ".choice", c.parentElement).forEach((x) => x.classList.remove("sel"));
        c.classList.add("sel");
      }
      if (e.target.closest("[data-next]")) go(Math.min(step + 1, steps.length - 1));
      if (e.target.closest("[data-back]")) go(Math.max(step - 1, 0));
    });
    booker.addEventListener("submit", (e) => { e.preventDefault(); go(steps.length - 1); });
    go(0);
  }

  /* Chat (production: tawk.to widget, trained on services + FAQs) */
  const chatBtn = $(".chat-bubble"), chat = $(".chat-panel");
  if (chatBtn && chat) chatBtn.addEventListener("click", () => chat.classList.toggle("on"));

  /* Jump-nav active state on interior pages */
  const jumps = $$(".jump a");
  if (jumps.length) {
    const so = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) jumps.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    jumps.forEach((a) => { const t = $(a.getAttribute("href")); if (t) so.observe(t); });
  }
})();

/* Brand film modal */
(function () {
  const modal = document.getElementById("film");
  if (!modal) return;
  const video = modal.querySelector("video");
  const close = () => { modal.hidden = true; video.pause(); };
  document.querySelectorAll("[data-film]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); modal.hidden = false; video.play().catch(() => {});
  }));
  modal.querySelector(".film-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });
})();
