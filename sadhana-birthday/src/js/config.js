/* ============================================================
   SITE CONFIG — the few things you may want to change.
   ============================================================ */
window.SITE_CONFIG = {
  name: "Sadhana",

  /* ---------- MUSIC ----------
     Drop your own instrumental file at:  public/audio/background-music.mp3
     (or change `src` below). Music NEVER autoplays: she presses play.
     If the file is missing, a soft built-in ambient pad plays instead,
     so the music buttons always work. */
  music: {
    src: "public/audio/background-music.mp3",
    volume: 0.22,          // keep it low so it never fights the reading
    loop: true
  },

  /* Loader length in ms (she can also tap to skip) */
  loaderMs: 1900
};
