/* ============================================================
   GALLERY — builds every photo frame from the manifest and runs
   the lightbox. Frames always use the photo's REAL aspect ratio
   and rows size their cards so all photos in a row share one
   height: no stretching, no cropping, no overlap.
   ============================================================ */
(function () {
  const P = window.PHOTOS;
  const BY_ID = window.PHOTO_BY_ID;

  const WORLD_NOTE = {
    text: "Not every memory fits in a frame. These few came close.",
    small: "our little world"
  };

  function ratio(p) { return p.w / p.h; }
  function shapeOf(a) { return a < 0.62 ? "tall" : a > 1.5 ? "wide" : "mid"; }

  function img(p, eager) {
    const el = document.createElement("img");
    el.src = p.src;
    el.alt = p.alt;
    el.width = p.w;
    el.height = p.h;
    el.decoding = "async";
    el.loading = eager ? "eager" : "lazy";
    el.style.objectPosition = p.objectPosition || "50% 50%";
    return el;
  }

  /* ---------- a polaroid-style card ---------- */
  function buildCard(p, i) {
    const a = ratio(p);
    const fig = document.createElement("figure");
    fig.className = "card" + (i % 2 === 0 ? " card--tape" : "");
    fig.style.setProperty("--a", a.toFixed(4));
    fig.style.setProperty("--ar", p.w + " / " + p.h);
    fig.style.setProperty("--pos", p.objectPosition || "50% 50%");
    fig.dataset.shape = shapeOf(a);
    fig.dataset.id = p.id;

    let frame;
    if (p.gallery) {
      frame = document.createElement("button");
      frame.type = "button";
      frame.className = "card__frame";
      frame.setAttribute("aria-label", "Open photo: " + (p.caption || p.alt));
      frame.addEventListener("click", () => Lightbox.open(p.id));
    } else {
      frame = document.createElement("div");
      frame.className = "card__frame";
      frame.style.cursor = "default";
    }
    frame.appendChild(img(p, false));
    fig.appendChild(frame);

    const cap = document.createElement("figcaption");
    cap.textContent = p.caption || "";
    fig.appendChild(cap);
    return fig;
  }

  function buildNoteCard(a) {
    const fig = document.createElement("figure");
    fig.className = "card card--note card--tape";
    fig.style.setProperty("--a", a);
    fig.style.setProperty("--ar", "3 / 4");
    fig.dataset.shape = "tall";
    fig.innerHTML =
      '<div class="card__frame"><div><p class="hand">' + WORLD_NOTE.text + '</p><small>' + WORLD_NOTE.small + '</small></div></div>' +
      '<figcaption aria-hidden="true">&nbsp;</figcaption>';
    return fig;
  }

  /* ---------- rows: photos sharing `row` sit side-by-side ---------- */
  function buildRows(sectionName, mountId, extras) {
    const mount = document.getElementById(mountId);
    if (!mount) return;
    const groups = new Map();
    P.filter(p => p.section === sectionName && p.row).forEach(p => {
      if (!groups.has(p.row)) groups.set(p.row, []);
      groups.get(p.row).push(p);
    });

    let idx = 0;
    groups.forEach((list, key) => {
      const row = document.createElement("div");
      row.className = "row";
      const inner = document.createElement("div");
      inner.className = "row__inner";

      let sum = 0, n = 0;
      list.forEach(p => { inner.appendChild(buildCard(p, idx++)); sum += ratio(p); n++; });
      if (extras && extras[key]) { inner.appendChild(extras[key]()); sum += 0.75; n++; }

      inner.style.setProperty("--sum", sum.toFixed(4));
      inner.style.setProperty("--n", n);
      row.appendChild(inner);

      if (key === "u4") {                       // little caption above the childhood row
        const label = document.createElement("p");
        label.className = "row-label";
        label.textContent = "and the little things in between";
        mount.appendChild(label);
      }
      mount.appendChild(row);
    });
  }

  /* chat screenshots: one row, two phones */
  function buildChats() {
    const mount = document.getElementById("chatRows");
    if (!mount) return;
    const list = P.filter(p => p.section === "memories");
    const row = document.createElement("div");
    row.className = "row";
    const inner = document.createElement("div");
    inner.className = "row__inner";
    let sum = 0;
    list.forEach((p, i) => { inner.appendChild(buildCard(p, i)); sum += ratio(p); });
    inner.style.setProperty("--sum", sum.toFixed(4));
    inner.style.setProperty("--n", list.length);
    row.appendChild(inner);
    mount.appendChild(row);
  }

  /* ---------- single featured photos ---------- */
  function buildArch(id, mountId) {
    const p = BY_ID[id], mount = document.getElementById(mountId);
    if (!p || !mount) return;
    const im = img(p, id === "hero");
    mount.appendChild(im);
  }
  function buildMet() {
    const p = BY_ID.met, mount = document.getElementById("metPhoto");
    if (!p || !mount) return;
    mount.appendChild(buildCard(p, 0));
  }

  /* ============================================================
     LIGHTBOX
     ============================================================ */
  const Lightbox = (function () {
    const root = document.getElementById("lightbox");
    const imgEl = document.getElementById("lbImg");
    const cap = document.getElementById("lbCap");
    const count = document.getElementById("lbCount");
    const list = P.filter(p => p.gallery);
    let cur = 0, lastFocus = null;

    function show(i) {
      cur = (i + list.length) % list.length;
      const p = list[cur];
      imgEl.src = p.src;
      imgEl.alt = p.alt;
      cap.textContent = p.caption || "";
      count.textContent = (cur + 1) + " / " + list.length;
    }
    function open(id) {
      const i = list.findIndex(p => p.id === id);
      if (i < 0) return;
      lastFocus = document.activeElement;
      show(i);
      root.hidden = false;
      document.documentElement.classList.add("is-locked");
      document.getElementById("lbClose").focus();
    }
    function close() {
      root.hidden = true;
      document.documentElement.classList.remove("is-locked");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.getElementById("lbClose").addEventListener("click", close);
    document.getElementById("lbPrev").addEventListener("click", () => show(cur - 1));
    document.getElementById("lbNext").addEventListener("click", () => show(cur + 1));
    root.addEventListener("click", e => { if (e.target === root) close(); });
    document.addEventListener("keydown", e => {
      if (root.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1);
      else if (e.key === "ArrowRight") show(cur + 1);
      else if (e.key === "Tab") {              // keep focus inside the viewer
        const f = root.querySelectorAll("button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // simple swipe on touch devices
    let sx = null;
    root.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
      sx = null;
    }, { passive: true });
    return { open, close };
  })();

  /* ---------- build everything ---------- */
  buildArch("hero", "heroPhoto");
  buildMet();
  buildRows("world", "worldRows", { w2: () => buildNoteCard(0.75) });
  buildRows("universe", "universeRows");
  buildChats();
  buildArch("final", "finalPhoto");

  window.Lightbox = Lightbox;
})();
