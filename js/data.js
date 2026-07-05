/* ==========================================================================
   AnimeVerse — Data Layer
   --------------------------------------------------------------------------
   All content lives here, completely separated from the UI logic (app.js).
   Why this matters:
   - Adding/removing an anime never touches presentation code.
   - Later in this project, this "hardcoded" data becomes the perfect
     candidate to replace with an API, a database, or Kubernetes ConfigMaps —
     the UI code won't need to change.
   Each anime object:
     id        → unique number (used as a stable identifier)
     title     → English title (factual metadata)
     japanese  → original Japanese title (displayed on card art)
     genres    → array of genre strings (drives categories + filters)
     rating    → community score out of 10
     year      → first air year
     episodes  → episode count
     status    → "Ongoing" | "Completed"
     synopsis  → short original one-line description
     gradient  → CSS gradient used as original "poster art"
                 (keeps the project copyright-safe: no downloaded artwork)
     trendingRank → 1–5 if the title appears in the Trending section
     featured  → true for the single Featured spotlight
   ========================================================================== */

const animeData = [
  {
    id: 1,
    title: "Attack on Titan",
    japanese: "進撃の巨人",
    genres: ["Action", "Drama"],
    rating: 9.1,
    year: 2013,
    episodes: 89,
    status: "Completed",
    synopsis: "Humanity fights for survival behind massive walls as towering man-eating giants threaten to wipe them out.",
    gradient: "linear-gradient(135deg, #1e1b4b, #881337)"
  },
  {
    id: 2,
    title: "Demon Slayer",
    japanese: "鬼滅の刃",
    genres: ["Action", "Fantasy"],
    rating: 8.7,
    year: 2019,
    episodes: 63,
    status: "Ongoing",
    synopsis: "A kind-hearted boy becomes a demon slayer to avenge his family and find a cure for his sister.",
    gradient: "linear-gradient(135deg, #065f46, #7c3aed)",
    trendingRank: 4
  },
  {
    id: 3,
    title: "Jujutsu Kaisen",
    japanese: "呪術廻戦",
    genres: ["Action", "Supernatural"],
    rating: 8.8,
    year: 2020,
    episodes: 47,
    status: "Ongoing",
    synopsis: "A student swallows a cursed object and joins a secret school of sorcerers to battle deadly curses.",
    gradient: "linear-gradient(135deg, #1e3a8a, #7c3aed)",
    trendingRank: 3
  },
  {
    id: 4,
    title: "One Piece",
    japanese: "ワンピース",
    genres: ["Adventure", "Fantasy"],
    rating: 9.0,
    year: 1999,
    episodes: 1100,
    status: "Ongoing",
    synopsis: "A rubber-bodied pirate gathers a loyal crew and sails the seas in search of the legendary treasure.",
    gradient: "linear-gradient(135deg, #b45309, #dc2626)",
    trendingRank: 5
  },
  {
    id: 5,
    title: "Fullmetal Alchemist: Brotherhood",
    japanese: "鋼の錬金術師",
    genres: ["Adventure", "Drama"],
    rating: 9.2,
    year: 2009,
    episodes: 64,
    status: "Completed",
    synopsis: "Two brothers use alchemy in a desperate quest to restore their bodies after a forbidden ritual goes wrong.",
    gradient: "linear-gradient(135deg, #78350f, #b45309)"
  },
  {
    id: 6,
    title: "Death Note",
    japanese: "デスノート",
    genres: ["Thriller", "Supernatural"],
    rating: 9.0,
    year: 2006,
    episodes: 37,
    status: "Completed",
    synopsis: "A genius student finds a supernatural notebook that kills anyone whose name is written inside it.",
    gradient: "linear-gradient(135deg, #111827, #4c1d95)"
  },
  {
    id: 7,
    title: "Naruto Shippuden",
    japanese: "ナルト疾風伝",
    genres: ["Action", "Adventure"],
    rating: 8.7,
    year: 2007,
    episodes: 500,
    status: "Completed",
    synopsis: "A young ninja chases his dream of becoming his village's leader while confronting powerful enemies.",
    gradient: "linear-gradient(135deg, #9a3412, #ea580c)"
  },
  {
    id: 8,
    title: "My Hero Academia",
    japanese: "僕のヒーローアカデミア",
    genres: ["Action", "Comedy"],
    rating: 8.4,
    year: 2016,
    episodes: 159,
    status: "Completed",
    synopsis: "In a world where superpowers are the norm, a powerless boy inherits the greatest ability of all.",
    gradient: "linear-gradient(135deg, #1d4ed8, #dc2626)"
  },
  {
    id: 9,
    title: "Chainsaw Man",
    japanese: "チェンソーマン",
    genres: ["Action", "Horror"],
    rating: 8.5,
    year: 2022,
    episodes: 12,
    status: "Ongoing",
    synopsis: "A debt-ridden devil hunter merges with his chainsaw devil companion to survive a brutal world.",
    gradient: "linear-gradient(135deg, #7f1d1d, #ea580c)"
  },
  {
    id: 10,
    title: "Spy x Family",
    japanese: "スパイファミリー",
    genres: ["Comedy", "Slice of Life"],
    rating: 8.6,
    year: 2022,
    episodes: 37,
    status: "Ongoing",
    synopsis: "A spy, an assassin, and a telepath form a fake family — each hiding their secret from the others.",
    gradient: "linear-gradient(135deg, #831843, #f472b6)"
  },
  {
    id: 11,
    title: "Hunter x Hunter",
    japanese: "ハンターハンター",
    genres: ["Adventure", "Fantasy"],
    rating: 9.0,
    year: 2011,
    episodes: 148,
    status: "Completed",
    synopsis: "A boy takes the deadly Hunter Exam to find his missing father and discovers a dangerous hidden world.",
    gradient: "linear-gradient(135deg, #14532d, #65a30d)"
  },
  {
    id: 12,
    title: "Steins;Gate",
    japanese: "シュタインズ・ゲート",
    genres: ["Sci-Fi", "Thriller"],
    rating: 9.1,
    year: 2011,
    episodes: 24,
    status: "Completed",
    synopsis: "A self-proclaimed mad scientist accidentally invents a way to send messages into the past.",
    gradient: "linear-gradient(135deg, #0f172a, #0891b2)"
  },
  {
    id: 13,
    title: "Solo Leveling",
    japanese: "俺だけレベルアップな件",
    genres: ["Action", "Fantasy"],
    rating: 8.7,
    year: 2024,
    episodes: 25,
    status: "Ongoing",
    synopsis: "The world's weakest hunter gains a mysterious system that lets him level up without limits.",
    gradient: "linear-gradient(135deg, #312e81, #7c3aed)",
    trendingRank: 1
  },
  {
    id: 14,
    title: "Frieren: Beyond Journey's End",
    japanese: "葬送のフリーレン",
    genres: ["Fantasy", "Drama"],
    rating: 9.3,
    year: 2023,
    episodes: 28,
    status: "Ongoing",
    synopsis: "An immortal elf mage retraces her old hero party's journey and slowly learns what it means to know humans.",
    gradient: "linear-gradient(135deg, #4c1d95, #60a5fa)",
    trendingRank: 2,
    featured: true
  },
  {
    id: 15,
    title: "One Punch Man",
    japanese: "ワンパンマン",
    genres: ["Action", "Comedy"],
    rating: 8.7,
    year: 2015,
    episodes: 24,
    status: "Ongoing",
    synopsis: "A hero who can defeat any enemy with a single punch struggles with the boredom of being unbeatable.",
    gradient: "linear-gradient(135deg, #dc2626, #facc15)"
  },
  {
    id: 16,
    title: "Vinland Saga",
    japanese: "ヴィンランド・サガ",
    genres: ["Action", "Drama"],
    rating: 8.8,
    year: 2019,
    episodes: 48,
    status: "Completed",
    synopsis: "A young warrior seeks revenge amid Viking conquests and discovers the true cost of violence.",
    gradient: "linear-gradient(135deg, #0c4a6e, #475569)"
  }
];
