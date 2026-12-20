/* ============================================================
   MUSIC — never autoplays. She presses play.
   1) tries public/audio/background-music.mp3
   2) if that file is missing, plays a soft built-in ambient pad
      so the buttons always do something meaningful.
   ============================================================ */
(function () {
  const cfg = (window.SITE_CONFIG && window.SITE_CONFIG.music) || {};
  const VOL = cfg.volume != null ? cfg.volume : 0.22;

  const playBtn = document.getElementById("musicPlay");
  const muteBtn = document.getElementById("musicMute");
  const tip = document.getElementById("musicTip");

  let mode = null;            // "file" | "synth"
  let playing = false;
  let muted = false;
  let audioEl = null;
  let tipTimer = null;

  function say(msg, ms) {
    tip.textContent = msg;
    tip.classList.add("is-on");
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => tip.classList.remove("is-on"), ms || 4200);
  }
  function sync() {
    playBtn.setAttribute("aria-pressed", String(playing));
    playBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    muteBtn.setAttribute("aria-pressed", String(muted));
    muteBtn.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
  }

  /* ---------------- built-in ambient pad ---------------- */
  const Synth = (function () {
    let ctx = null, master = null, timer = null, nextT = 0, step = 0;
    const CHORDS = [
      [130.81, 196.00, 261.63, 329.63, 392.00, 493.88],   // Cmaj9
      [110.00, 164.81, 220.00, 261.63, 329.63, 392.00],   // Am7
      [87.31, 130.81, 174.61, 220.00, 261.63, 329.63],    // Fmaj7
      [98.00, 146.83, 196.00, 246.94, 293.66, 329.63]     // G6/9
    ];
    const SPARKLE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const DUR = 8;

    function chord(freqs, t) {
      freqs.forEach((f, i) => {
        [["sine", 0], ["triangle", 5]].forEach(([type, det]) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = type; o.frequency.value = f; o.detune.value = det + (i % 2 ? 3 : -3);
          const peak = type === "sine" ? 0.07 : 0.025;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(peak, t + 3);
          g.gain.setValueAtTime(peak, t + DUR - 1);
          g.gain.linearRampToValueAtTime(0.0001, t + DUR + 3);
          o.connect(g); g.connect(master);
          o.start(t); o.stop(t + DUR + 3.2);
        });
      });
    }
    function sparkle(t) {
      const f = SPARKLE[Math.floor(Math.random() * SPARKLE.length)];
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 2.8);
    }
    function schedule() {
      while (nextT < ctx.currentTime + 12) {
        chord(CHORDS[step % CHORDS.length], nextT);
        for (let k = 0; k < 3; k++) sparkle(nextT + 1.5 + k * 2.4 + Math.random());
        nextT += DUR; step++;
      }
    }
    return {
      start() {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return false;
          ctx = new AC();
          master = ctx.createGain();
          const lp = ctx.createBiquadFilter();
          lp.type = "lowpass"; lp.frequency.value = 1800;
          master.connect(lp); lp.connect(ctx.destination);
          master.gain.value = 0.0001;
        }
        if (ctx.state === "suspended") ctx.resume();
        if (!timer) { nextT = ctx.currentTime + 0.2; schedule(); timer = setInterval(schedule, 1500); }
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(muted ? 0.0001 : VOL * 2.2, ctx.currentTime + 1.2);
        return true;
      },
      pause() {
        if (!ctx) return;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
        setTimeout(() => { if (!playing && ctx) ctx.suspend(); }, 700);
      },
      mute(m) {
        if (!ctx) return;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(m ? 0.0001 : VOL * 2.2, ctx.currentTime + 0.3);
      }
    };
  })();

  /* ---------------- file playback with fallback ---------------- */
  async function startFile() {
    if (!audioEl) {
      audioEl = new Audio(cfg.src);
      audioEl.loop = cfg.loop !== false;
      audioEl.volume = VOL;
      audioEl.preload = "auto";
    }
    audioEl.muted = muted;
    await audioEl.play();            // rejects if the file is missing
  }

  async function play() {
    if (mode !== "synth") {
      try { await startFile(); mode = "file"; playing = true; sync(); return; }
      catch (e) { mode = "synth"; }
    }
    if (Synth.start()) {
      playing = true; sync();
      say("Playing a soft built-in tune. Add your own song at public/audio/background-music.mp3", 5200);
    } else {
      say("Sorry, this browser can't play audio.");
    }
  }
  function pause() {
    playing = false;
    if (mode === "file" && audioEl) audioEl.pause();
    if (mode === "synth") Synth.pause();
    sync();
  }

  playBtn.addEventListener("click", () => { playing ? pause() : play(); });
  muteBtn.addEventListener("click", () => {
    muted = !muted;
    if (audioEl) audioEl.muted = muted;
    if (mode === "synth" && playing) Synth.mute(muted);
    sync();
    say(muted ? "Music muted" : "Music unmuted", 1600);
  });

  sync();
  window.Music = { play, pause };
})();
