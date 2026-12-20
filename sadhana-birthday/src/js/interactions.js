/* ============================================================
   INTERACTIONS — menu, memory cards, envelope & letter, buttons
   ============================================================ */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const hasGsap = typeof window.gsap !== "undefined";
  const reduce = document.documentElement.classList.contains("rm");

  /* ---------------- menu ---------------- */
  const menuBtn = $("#menuBtn"), menu = $("#menu");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.querySelector(".menu-btn__label").textContent = open ? "Close" : "Menu";
    if (open) {
      menu.hidden = false;
      document.documentElement.classList.add("is-locked");
      if (hasGsap && !reduce) gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: .35 });
      menu.querySelector("a").focus();
    } else {
      document.documentElement.classList.remove("is-locked");
      if (hasGsap && !reduce) gsap.to(menu, { opacity: 0, duration: .25, onComplete: () => { menu.hidden = true; } });
      else menu.hidden = true;
    }
  }
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    setMenu(false);
    setTimeout(() => target && target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 60);
  }));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
  });

  /* ---------------- hero button & cue & back-to-top ---------------- */
  $("#heroBtn").addEventListener("click", () => {
    $("#met").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
  $$(".scroll-cue").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    $("#met").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }));
  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  /* ---------------- little memories: flip cards ---------------- */
  const MEMORIES = [
    ["Our overnight conversations", "Hours that felt like minutes, and a night that never wanted to end."],
    ["Holding her tiny hands while travelling", "Little hands, and the safest place on every road."],
    ["Our first kiss", "One quiet second that I still carry with me."],
    ["Her playful bites on my hands", "Tiny bites, and the biggest smiles."],
    ["Massaging her legs during travelling", "Long journeys felt gentler when I could take care of you."],
    ["Our little arguments", "Small storms that never stayed for long."],
    ["Convincing each other after fights", "Every little fight ended in a little smile."],
    ["Our video calls", "Miles apart, and your face still lit up my screen."]
  ];
  const flips = $("#flips");
  MEMORIES.forEach((m, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "flip reveal";
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", m[0] + ". Tap to turn the card over.");
    b.innerHTML =
      '<span class="flip__inner">' +
        '<span class="flip__face flip__front"><span class="flip__no">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="flip__title">' + m[0] + '</span><span class="flip__tap">tap to turn over</span></span>' +
        '<span class="flip__face flip__back"><span class="flip__poem">' + m[1] + '</span></span>' +
      '</span>';
    b.addEventListener("click", () => {
      const on = b.classList.toggle("is-flipped");
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", m[0] + (on ? ". " + m[1] + " Tap to turn back." : ". Tap to turn the card over."));
    });
    li.appendChild(b);
    flips.appendChild(li);
  });

  /* ---------------- the envelope & letter ---------------- */
  const env = $("#envelope"), paper = $("#paper"), foldBtn = $("#foldBtn");
  const flap = $(".envelope__flap"), seal = $(".envelope__seal");
  const peek = $(".envelope__peek"), hint = $(".envelope__hint");
  const letterBits = () => $$(".letter__greet, .lp, .letter__note", paper);
  let opened = false, tl = null, batch = [];

  function killBatch() { batch.forEach(t => t.kill()); batch = []; }

  function revealLetterBits() {
    if (!window.ScrollTrigger) { letterBits().forEach(el => el.style.opacity = 1); gsap.set(foldBtn, { opacity: 1 }); return; }
    killBatch();
    gsap.set(letterBits(), { opacity: 0, y: 16 });
    gsap.set(foldBtn, { opacity: 0 });
    batch = ScrollTrigger.batch(letterBits().concat([foldBtn]), {
      start: "top 94%",
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "power2.out", stagger: .22, overwrite: true })
    });
    ScrollTrigger.refresh();
  }

  function openLetter() {
    if (opened) return;
    opened = true;
    env.setAttribute("aria-expanded", "true");

    if (!hasGsap || reduce) {            // simple, accessible fallback
      env.style.display = "none";
      paper.style.cssText = "height:auto;opacity:1;visibility:visible;overflow:visible";
      letterBits().forEach(el => el.style.opacity = 1);
      foldBtn.style.opacity = 1;
      paper.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }

    tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.to(hint, { opacity: 0, duration: .25 }, 0)
      .to(seal, { scale: 0, opacity: 0, duration: .35 }, 0)
      .to(flap, { rotateX: 180, duration: .85 }, .2)
      .set(flap, { zIndex: 1 }, .6)
      .to(peek, { yPercent: -42, duration: .9 }, .75)
      .to(env, { autoAlpha: 0, y: 26, scale: .96, duration: .55 }, 1.65)
      .to(env, { height: 0, marginBottom: 0, duration: .6 }, 1.9)
      .set(paper, { visibility: "visible" }, 1.95)
      .to(paper, { height: "auto", opacity: 1, duration: 1.2, ease: "power2.out", onUpdate: () => window.ScrollTrigger && ScrollTrigger.update() }, 1.95)
      .add(() => { revealLetterBits(); }, 2.6);

    // gently bring the paper into view
    setTimeout(() => {
      const top = paper.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: "smooth" });
    }, 2300);
  }

  function foldLetter() {
    if (!opened) return;
    opened = false;
    env.setAttribute("aria-expanded", "false");
    if (!hasGsap || reduce || !tl) {
      env.style.display = "";
      paper.style.cssText = "";
      env.focus();
      return;
    }
    killBatch();
    gsap.to(paper, { height: 0, opacity: 0, duration: .8, ease: "power2.inOut", onComplete: () => {
      gsap.set(paper, { visibility: "hidden" });
      tl.timeScale(1.6).reverse();
      const top = $("#letterStage").getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top, behavior: "smooth" });
      tl.eventCallback("onReverseComplete", () => { gsap.set(env, { clearProps: "height,marginBottom" }); env.focus(); });
    }});
  }

  env.addEventListener("click", openLetter);
  foldBtn.addEventListener("click", foldLetter);
})();
