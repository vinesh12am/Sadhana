/* ============================================================
   ANIMATIONS — GSAP + ScrollTrigger
   · multi-layer parallax (different layers, different speeds)
   · scroll-triggered reveals
   · "miss" section, poem reveal
   Parallax is reduced on phones and disabled for reduced-motion.
   ============================================================ */
window.Animations = (function () {
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  let ready = false;

  function init() {
    if (ready) return;
    ready = true;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const k = mobile ? 0.3 : 1;                 // parallax intensity
    const A = 90 * k;                           // px of travel per unit of depth

    /* ---------- 1 · layered parallax ---------- */
    $$("[data-depth]").forEach(el => {
      const depth = parseFloat(el.dataset.depth);
      if (!depth) return;
      const section = el.closest("section") || el.parentElement;
      const isFirst = section.id === "opening";
      gsap.fromTo(el,
        { y: isFirst ? 0 : depth * A },
        {
          y: isFirst ? -depth * A * 2 : -depth * A,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: isFirst ? "top top" : "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
    });

    /* gentle depth between photo rows (cards inside a row stay perfectly aligned) */
    if (!mobile) {
      $$(".rows .row").forEach((row, i) => {
        const dir = i % 2 ? -1 : 1;
        gsap.fromTo(row, { y: 10 * dir }, {
          y: -10 * dir, ease: "none",
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true }
        });
      });
    }

    /* ---------- 2 · scroll reveals ---------- */
    $$(".reveal").forEach(el => {
      const hasDepth = el.hasAttribute("data-depth");   // don't fight the parallax transform
      gsap.fromTo(el,
        hasDepth ? { opacity: 0 } : { opacity: 0, y: 34 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: "power3.out", clearProps: hasDepth ? "" : "transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true }
        });
    });

    /* photo cards: staggered per row */
    $$(".row__inner").forEach(inner => {
      const cards = $$(".card", inner);
      gsap.fromTo(cards, { opacity: 0, y: 46, scale: .97 }, {
        opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out", stagger: .16, clearProps: "transform",
        scrollTrigger: { trigger: inner, start: "top 88%", once: true }
      });
    });

    /* ---------- 3 · the little things I miss ---------- */
    const items = $$(".miss__item");
    items.forEach((item, i) => {
      const parts = $$(".miss__lead, .miss__big", item);
      const last = i === items.length - 1;
      const t = gsap.timeline({
        scrollTrigger: { trigger: item, start: "top 80%", end: last ? "center center" : "bottom 22%", scrub: .7 }
      });
      t.fromTo(parts, { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: .4, stagger: .12, ease: "power2.out" });
      if (last) return;
      t.to(parts, { opacity: 1, duration: .28 })
       .to(parts, { opacity: .1, y: -34, duration: .32, stagger: .05, ease: "power1.in" });
    });

    /* ---------- 4 · the poem ---------- */
    poem();

    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  function poem() {
    const track = document.getElementById("poemTrack");
    const sec = document.getElementById("poem");
    if (!track) return;
    const intro = document.getElementById("poemIntro");
    const introLines = $$("p", intro);
    const lines = $$(".pl", track);
    const sign = document.getElementById("poemSign");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: track, start: "top top", end: "bottom bottom", scrub: .9,
        onUpdate: self => sec.classList.toggle("is-final", self.progress > 0.93)
      }
    });
    const from = { opacity: 0, y: 26, filter: "blur(7px)" };
    const to = { opacity: 1, y: 0, filter: "blur(0px)", ease: "power2.out" };

    introLines.forEach((p, i) => tl.fromTo(p, from, { ...to, duration: 5 }, 4 + i * 7));
    tl.to(intro, { opacity: 0, y: -30, duration: 6, ease: "power1.in" }, 40);
    lines.forEach((p, j) => tl.fromTo(p, from, { ...to, duration: 6 }, 50 + j * 8));
    tl.to(lines, { color: "#F6EFD2", textShadow: "0 0 26px rgba(216,201,154,.55)", duration: 5, stagger: .5 }, 90);
    tl.fromTo(sign, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 4, ease: "power2.out" }, 93);
    tl.to({}, { duration: 3 }, 97);                 // let the final image rest
  }

  return { init };
})();
