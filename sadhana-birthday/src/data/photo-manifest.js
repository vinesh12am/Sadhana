/* ============================================================
   PHOTO MANIFEST — single source of truth for every photograph.

   Every frame on the website uses the photo's REAL aspect ratio
   (w / h), so nothing is stretched and nothing is cropped.
   `objectPosition` is still set per image as a safety net: if you
   ever change a frame's shape, the face stays in view.

   category : individual | together | childhood | chat
   section  : universe | world | memories | hero | final | met | childhood
   row      : photos sharing a row are laid out side by side with the
              same height (widths are proportional to aspect ratio).
   ============================================================ */
window.PHOTOS = [
  /* ---------- SECTION 01 · hero ---------- */
  {
    id: "hero",
    src: "public/images/file_0000000057c08211b20afc9a8221a55a.jpg",
    category: "individual", section: "hero",
    w: 1152, h: 1536, objectPosition: "50% 38%",
    alt: "Sadhana in a deep green kurta, smiling with both hands near her face, standing in front of green trees",
    caption: ""
  },

  /* ---------- SECTION 02 · and then, we met ---------- */
  {
    id: "met",
    src: "public/images/IMG_20260214_155949296_HDR_PORTRAIT.jpg",
    category: "individual", section: "met",
    w: 1350, h: 1800, objectPosition: "50% 14%",
    alt: "Sadhana in a white kurta printed with blue and yellow flowers, giving a thumbs up in warm sunlight",
    caption: "Sunlight and a thumbs up"
  },

  /* ---------- SECTION 03 · our little world (together) ---------- */
  {
    id: "world-bus", src: "public/images/IMG_20261002_080919.jpg",
    category: "together", section: "world", row: "w1", gallery: true,
    w: 1800, h: 1350, objectPosition: "40% 40%",
    alt: "Sadhana and her partner leaning their heads together for a selfie inside a bus",
    caption: "Side by side, somewhere on the road"
  },
  {
    id: "world-hands", src: "public/images/IMG_20260911_152111.jpg",
    category: "together", section: "world", row: "w1", gallery: true,
    w: 1350, h: 1800, objectPosition: "58% 58%",
    alt: "Two hands held together on a bus seat, a gold bracelet on one wrist",
    caption: "Your tiny hand in mine"
  },
  {
    id: "world-temple", src: "public/images/IMG_20261002_102905.jpg",
    category: "together", section: "world", row: "w2", gallery: true,
    w: 1800, h: 1350, objectPosition: "60% 40%",
    alt: "Sadhana and her partner taking a selfie inside a temple, she wears a garland of jasmine flowers",
    caption: "A temple day, side by side"
  },

  /* ---------- SECTION 04 · her little universe (individual) ---------- */
  {
    id: "u-saree", src: "public/images/IMG_20260301_171529174_HDR.jpg",
    category: "individual", section: "universe", row: "u1", gallery: true,
    w: 1350, h: 1800, objectPosition: "48% 32%",
    alt: "Sadhana in a teal and purple silk saree, standing in front of a bougainvillea bush",
    caption: "Like a flower garden"
  },
  {
    id: "u-black", src: "public/images/IMG_20260810_163927497_HDR.jpg",
    category: "individual", section: "universe", row: "u1", gallery: true,
    w: 809, h: 1800, objectPosition: "53% 39%",
    alt: "Sadhana in a black kurta with her long hair down, looking back over her shoulder with a smile",
    caption: "That look back"
  },
  {
    id: "u-green", src: "public/images/IMG_20260226_172823582_HDR.jpg",
    category: "individual", section: "universe", row: "u1", gallery: true,
    w: 1350, h: 1800, objectPosition: "60% 50%",
    alt: "Sadhana in a green dress with bangles and a flower in her hair, resting her head on her arms",
    caption: "Quiet and lovely"
  },
  {
    id: "u-glasses", src: "public/images/IMG_20260906_121531394_HDR.jpg",
    category: "individual", section: "universe", row: "u2", gallery: true,
    w: 1800, h: 1013, objectPosition: "40% 42%",
    alt: "Sadhana in round glasses taking a selfie with a thumbs up",
    caption: "Thumbs up, as always"
  },
  {
    id: "u-blue", src: "public/images/IMG_20260301_170341188_HDR.jpg",
    category: "individual", section: "universe", row: "u2", gallery: true,
    w: 1350, h: 1800, objectPosition: "72% 56%",
    alt: "Close portrait of Sadhana in a blue and gold silk blouse, resting her cheek on her arms and looking down",
    caption: "Lost in thought"
  },
  {
    id: "u-fort", src: "public/images/IMG_20261002_094600.jpg",
    category: "individual", section: "universe", row: "u3", gallery: true,
    w: 1350, h: 1800, objectPosition: "50% 40%",
    alt: "Sadhana in glasses, a pink tee and blue trousers, leaning on a red and white wall with a hill fort behind her",
    caption: "Wherever the road went"
  },
  {
    id: "u-laugh", src: "public/images/IMG_20260915_170334.jpg",
    category: "individual", section: "universe", row: "u3", gallery: true,
    w: 1350, h: 1800, objectPosition: "93% 27%",
    alt: "Sadhana laughing and covering her face with her hand at a table with a banana-leaf meal",
    caption: "That laugh"
  },
  {
    id: "u-smile", src: "public/images/Snapchat-1535065567.jpg",
    category: "individual", section: "universe", row: "u3", gallery: true,
    w: 1800, h: 1013, objectPosition: "73% 30%",
    alt: "Sadhana smiling brightly in a selfie, with a little boy in a red t-shirt beside her",
    caption: "That smile"
  },
  {
    id: "u-child", src: "public/images/IMG-20260907-WA0043.jpg",
    category: "childhood", section: "universe", row: "u4", gallery: true,
    w: 780, h: 1040, objectPosition: "45% 42%",
    alt: "A childhood portrait against a blue background, with a small red bindi",
    caption: "Little Sadhana"
  },
  {
    id: "u-dance", src: "public/images/IMG-20260908-WA0032.jpg",
    category: "childhood", section: "universe", row: "u4", gallery: true,
    w: 1040, h: 780, objectPosition: "55% 40%",
    alt: "An old photograph of little girls in white frocks dancing on a stage",
    caption: "A little stage, a big smile"
  },
  {
    id: "u-cake", src: "public/images/IMG_20260915_200526.jpg",
    category: "object", section: "universe", row: "u4", gallery: true,
    w: 1800, h: 1350, objectPosition: "50% 50%",
    alt: "A slice of chocolate cake on a dark plate with a wooden fork",
    caption: "Something sweet"
  },

  /* ---------- SECTION 05 · the little memories (chat screens) ---------- */
  {
    id: "chat-wa",
    src: "public/images/Screenshot_2026_09_09_00_25_58_034_com_whatsapp.jpg",
    category: "chat", section: "memories", gallery: true,
    w: 810, h: 1800, objectPosition: "50% 0%",
    alt: "A late-night WhatsApp chat with playful messages and emojis",
    caption: "Late-night messages"
  },
  {
    id: "chat-snap",
    src: "public/images/Screenshot_2026_12_19_21_14_39_318_com_snapchat_android.jpg",
    category: "chat", section: "memories", gallery: true,
    w: 810, h: 1800, objectPosition: "50% 0%",
    alt: "A Snapchat conversation with a contact named Jerry, full of small teasing messages",
    caption: "Tiny teasing, tiny smiles"
  },

  /* ---------- SECTION 09 · final birthday ---------- */
  {
    id: "final",
    src: "public/images/IMG_20260212_161544042_HDR.jpg",
    category: "individual", section: "final",
    w: 1350, h: 1800, objectPosition: "53% 24%",
    alt: "Sadhana in a soft pale-green salwar suit with floral embroidery, both hands near her ears and a gentle smile",
    caption: ""
  }
];

/* Quick lookup helpers (used by gallery.js) */
window.PHOTO_BY_ID = Object.fromEntries(window.PHOTOS.map(p => [p.id, p]));
