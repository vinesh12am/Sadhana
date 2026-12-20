/* ============================================================
   MAIN — boot sequence, ambient botanicals, stars, final bloom
   ============================================================ */
(function () {
  const root = document.documentElement;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const rand = (a, b) => a + Math.random() * (b - a);
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  const reduce = root.classList.contains("rm");
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const NS = "http://www.w3.org/2000/svg";

  /* if GSAP didn't load, show everything plainly instead of leaving it hidden */
  if (!hasGsap) { root.classList.add("rm"); }

  /* ---------- ambient petals & leaves (fixed, very subtle) ---------- */
  function buildAmbient() {
    const mount = $("#ambient");
    const count = reduce ? 0 : mobile ? 7 : 15;
    const kinds = [
      { id: "petal", color: "#FFFFFF", op: .9 },
      { id: "petal", color: "#D8C99A", op: .75 },
      { id: "leaf",  color: "#A8C3A0", op: .7 },
      { id: "petal", color: "#D7E8D2", op: .95 },
      { id: "leaf",  color: "#C4D9BD", op: .75 }
    ];
    for (let i = 0; i < count; i++) {
      const kd = kinds[i % kinds.length];
      const size = rand(14, 30);
      const d = document.createElement("div");
      d.className = "amb";
      d.style.left = rand(0, 100) + "%";
      d.style.width = size + "px";
      d.style.height = size * 1.35 + "px";
      d.style.opacity = kd.op;
      d.style.color = kd.color;
      d.style.filter = "drop-shadow(0 1px 2px rgba(48,74,56,.18))";
      d.style.setProperty("--dur", rand(24, 44) + "s");
      d.style.setProperty("--delay", -rand(0, 40) + "s");
      d.style.setProperty("--dx", rand(-90, 120) + "px");
      d.style.setProperty("--rot", rand(180, 520) + "deg");
      d.style.setProperty("--sway", rand(14, 40) + "px");
      d.style.setProperty("--swayDur", rand(4, 8) + "s");
      d.innerHTML = '<svg aria-hidden="true"><use href="#' + kd.id + '"/></svg>';
      mount.appendChild(d);
    }

    /* a couple of butterflies */
    if (reduce) return;
    const nb = mobile ? 1 : 2;
    for (let i = 0; i < nb; i++) {
      const b = document.createElementNS(NS, "svg");
      b.setAttribute("viewBox", "0 0 40 32");
      b.setAttribute("class", "butterfly");
      b.setAttribute("aria-hidden", "true");
      const col = i ? "#D8C99A" : "#A8C3A0";
      b.innerHTML =
        '<g class="wing" style="transform-box:view-box;transform-origin:20px 16px;animation-delay:' + i * .2 + 's">' +
          '<path d="M20 16C12 2 2 4 3 13C4 20 12 22 20 17Z" fill="' + col + '"/><path d="M20 17C13 20 8 30 14 30C19 30 21 22 20 17Z" fill="' + col + '" opacity=".75"/></g>' +
        '<g class="wing" style="transform-box:view-box;transform-origin:20px 16px;animation-delay:' + i * .2 + 's">' +
          '<path d="M20 16C28 2 38 4 37 13C36 20 28 22 20 17Z" fill="' + col + '"/><path d="M20 17C27 20 32 30 26 30C21 30 19 22 20 17Z" fill="' + col + '" opacity=".75"/></g>' +
        '<rect x="19.2" y="10" width="1.6" height="14" rx=".8" fill="#304A38" opacity=".7"/>';
      mount.appendChild(b);
      if (hasGsap) {
        gsap.set(b, { x: rand(0, innerWidth * .8), y: rand(innerHeight * .2, innerHeight * .8) });
        (function wander() {
          gsap.to(b, {
            x: rand(0, innerWidth - 50), y: rand(80, innerHeight - 80),
            rotation: rand(-18, 18), duration: rand(9, 14), ease: "sine.inOut", onComplete: wander
          });
        })();
      }
    }
  }

  /* ---------- stars for the poem ---------- */
  function buildStars() {
    const mount = $("#stars");
    const n = mobile ? 40 : 80;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("i");
      s.className = "star";
      const sz = rand(1.5, 3.6);
      s.style.cssText = "left:" + rand(0, 100) + "%;top:" + rand(0, 100) + "%;width:" + sz + "px;height:" + sz + "px;" +
        "--tw:" + rand(2.8, 6) + "s;--twd:" + -rand(0, 6) + "s;";
      mount.appendChild(s);
    }
  }

  /* ---------- final bloom: slow falling petals, only while in view ---------- */
  function buildBloom() {
    const sec = $("#birthday"), mount = $("#bloom");
    if (reduce) return;
    const n = mobile ? 8 : 16;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "bp";
      const sz = rand(16, 30);
      p.style.cssText = "left:" + rand(2, 98) + "%;width:" + sz + "px;height:" + sz * 1.4 + "px;color:" + (i % 3 === 0 ? "#D8C99A" : i % 3 === 1 ? "#A8C3A0" : "#FFFFFF") + ";" +
        "--dur:" + rand(12, 20) + "s;--delay:" + -rand(0, 20) + "s;--dx:" + rand(-80, 80) + "px;--rot:" + rand(160, 420) + "deg;" +
        "filter:drop-shadow(0 1px 2px rgba(48,74,56,.15))";
      p.innerHTML = '<svg aria-hidden="true" width="100%" height="100%"><use href="#petal"/></svg>';
      p.style.animationPlayState = "paused";
      mount.appendChild(p);
    }
    new IntersectionObserver(entries => {
      entries.forEach(e => $$(".bp", mount).forEach(p => { p.style.animationPlayState = e.isIntersecting ? "running" : "paused"; }));
    }, { threshold: 0.1 }).observe(sec);
  }

  /* ---------- boot ---------- */
  buildAmbient();
  buildStars();
  buildBloom();

  const loader = $("#loader");

  function heroIntro() {
    if (!hasGsap || reduce) return;
    const line = $(".hero__line1"), title = $(".hero__title"), btn = $("#heroBtn");
    const photo = $(".hero__photo"), cue = $(".scroll-cue");
    gsap.set([line, title, btn, photo, cue], { opacity: 0 });
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .to(photo, { opacity: 1, duration: 1.4 }, 0)
      .fromTo(line, { y: 24 }, { opacity: 1, y: 0, duration: 1.3 }, .2)
      .fromTo(title, { y: 34, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5 }, 1.6)
      .fromTo(btn, { y: 20 }, { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" }, 2.7)
      .to(cue, { opacity: 1, duration: 1 }, 3.2);
  }

  let started = false;
  function start() {
    if (started) return;
    started = true;
    const done = () => {
      loader.style.display = "none";
      root.classList.remove("is-locked");
      if (hasGsap && !reduce) { window.Animations.init(); heroIntro(); }
    };
    if (hasGsap && !reduce) {
      gsap.to(loader, { yPercent: -100, duration: 1, ease: "power3.inOut", onComplete: done });
    } else {
      done();
    }
  }

  root.classList.add("is-locked");
  window.scrollTo(0, 0);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  if (hasGsap && !reduce) {
    gsap.from(".loader__inner > *", { opacity: 0, y: 18, duration: 1, stagger: .25, ease: "power2.out" });
    setTimeout(start, (window.SITE_CONFIG && window.SITE_CONFIG.loaderMs) || 1900);
  } else {
    start();
  }
  loader.addEventListener("click", start);   // tap to skip
})();
