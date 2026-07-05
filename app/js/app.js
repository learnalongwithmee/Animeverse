/* ==========================================================================
   AnimeVerse — Application Logic
   --------------------------------------------------------------------------
   Pattern used throughout: STATE → FILTER → RENDER
   1. User interacts (types a search, clicks a pill)
   2. We update the state variables
   3. We re-render the affected part of the page from `animeData`
   The HTML file only contains empty containers; everything dynamic is
   generated here from the data layer (js/data.js).
   ========================================================================== */

/* ---------- 1. DOM references (grabbed once, reused everywhere) ---------- */
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const hamburger = document.getElementById("hamburger");
const searchInput = document.getElementById("searchInput");
const trendingRow = document.getElementById("trendingRow");
const categoryGrid = document.getElementById("categoryGrid");
const featuredCard = document.getElementById("featuredCard");
const filterBar = document.getElementById("filterBar");
const animeGrid = document.getElementById("animeGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

/* ---------- 2. Application state ---------- */
let activeCategory = "All"; // currently selected genre pill
let searchQuery = "";       // current text in the search box

/* ---------- 3. Helpers ---------- */
const CATEGORY_ICONS = {
  "Action": "⚔️",
  "Adventure": "🗺️",
  "Comedy": "😄",
  "Drama": "🎭",
  "Fantasy": "🐉",
  "Horror": "🩸",
  "Sci-Fi": "🚀",
  "Slice of Life": "🍃",
  "Supernatural": "👻",
  "Thriller": "🕵️"
};

// Derive the genre list FROM the data instead of hardcoding it.
// Add a new anime with a new genre → the UI updates automatically.
function getAllGenres() {
  const genres = new Set();
  animeData.forEach(function (anime) {
    anime.genres.forEach(function (genre) {
      genres.add(genre);
    });
  });
  return Array.from(genres).sort();
}

function countByGenre(genre) {
  return animeData.filter(function (anime) {
    return anime.genres.includes(genre);
  }).length;
}

/* ---------- 4. Card templates (data object → HTML string) ---------- */
function createAnimeCard(anime) {
  const tags = anime.genres
    .map(function (genre) {
      return '<span class="tag">' + genre + "</span>";
    })
    .join("");

  return (
    '<article class="anime-card reveal" data-id="' + anime.id + '">' +
      '<div class="card-art" style="background:' + anime.gradient + '">' +
        '<span class="card-jp">' + anime.japanese + "</span>" +
        '<span class="card-initial">' + anime.title.charAt(0) + "</span>" +
        '<span class="card-rating">★ ' + anime.rating.toFixed(1) + "</span>" +
        '<div class="card-overlay">' +
          "<p>" + anime.synopsis + "</p>" +
          '<button class="watchlist-btn" type="button">+ Watchlist</button>' +
        "</div>" +
      "</div>" +
      '<div class="card-body">' +
        '<h3 class="card-title">' + anime.title + "</h3>" +
        '<p class="card-meta">' + anime.year + " · " + anime.episodes + " eps · " + anime.status + "</p>" +
        '<div class="card-tags">' + tags + "</div>" +
      "</div>" +
    "</article>"
  );
}

function createTrendingCard(anime) {
  return (
    '<div class="trending-item reveal">' +
      '<span class="trending-rank">' + anime.trendingRank + "</span>" +
      createAnimeCard(anime) +
    "</div>"
  );
}

/* ---------- 5. Render functions ---------- */
function renderTrending() {
  const trending = animeData
    .filter(function (anime) {
      return anime.trendingRank;
    })
    .sort(function (a, b) {
      return a.trendingRank - b.trendingRank;
    });

  trendingRow.innerHTML = trending.map(createTrendingCard).join("");
}

function renderCategories() {
  const genres = getAllGenres();
  categoryGrid.innerHTML = genres
    .map(function (genre) {
      const icon = CATEGORY_ICONS[genre] || "✨";
      return (
        '<button class="category-card reveal" type="button" data-genre="' + genre + '">' +
          '<span class="category-icon">' + icon + "</span>" +
          '<span class="category-name">' + genre + "</span>" +
          '<span class="category-count">' + countByGenre(genre) + " titles</span>" +
        "</button>"
      );
    })
    .join("");
}

function renderFeatured() {
  const anime = animeData.find(function (a) {
    return a.featured;
  });
  if (!anime) return;

  const tags = anime.genres
    .map(function (genre) {
      return '<span class="tag">' + genre + "</span>";
    })
    .join("");

  featuredCard.innerHTML =
    '<div class="featured-art" style="background:' + anime.gradient + '">' +
      '<span class="featured-jp">' + anime.japanese + "</span>" +
      '<span class="featured-initial">' + anime.title.charAt(0) + "</span>" +
    "</div>" +
    '<div class="featured-info">' +
      '<span class="featured-badge">✦ Anime of the Season</span>' +
      "<h3>" + anime.title + "</h3>" +
      '<div class="featured-meta">' +
        '<span class="featured-rating">★ ' + anime.rating.toFixed(1) + "</span>" +
        "<span>" + anime.year + "</span>" +
        "<span>" + anime.episodes + " episodes</span>" +
        "<span>" + anime.status + "</span>" +
      "</div>" +
      "<p>" + anime.synopsis + "</p>" +
      '<div class="card-tags">' + tags + "</div>" +
      '<div class="featured-actions">' +
        '<a class="btn btn-primary" href="#collection">Start Watching</a>' +
        '<button class="btn btn-ghost watchlist-btn" type="button">+ Watchlist</button>' +
      "</div>" +
    "</div>";
}

function renderFilterBar() {
  const genres = ["All"].concat(getAllGenres());
  filterBar.innerHTML = genres
    .map(function (genre) {
      const activeClass = genre === activeCategory ? " active" : "";
      return (
        '<button class="filter-pill' + activeClass + '" type="button" data-genre="' + genre + '">' +
          genre +
        "</button>"
      );
    })
    .join("");
}

// The single source of truth for "which anime should be visible right now".
// Search and category filters are combined with AND logic.
function getFilteredAnime() {
  const query = searchQuery.trim().toLowerCase();

  return animeData.filter(function (anime) {
    const inCategory =
      activeCategory === "All" || anime.genres.includes(activeCategory);

    const inSearch =
      query === "" ||
      anime.title.toLowerCase().includes(query) ||
      anime.genres.some(function (genre) {
        return genre.toLowerCase().includes(query);
      });

    return inCategory && inSearch;
  });
}

function renderCollection() {
  const results = getFilteredAnime();

  animeGrid.innerHTML = results.map(createAnimeCard).join("");
  emptyState.hidden = results.length > 0;

  let countText = "Showing " + results.length + " of " + animeData.length + " titles";
  if (activeCategory !== "All") {
    countText += " in " + activeCategory;
  }
  resultsCount.textContent = countText;

  // New cards were just injected — register them for the reveal animation.
  observeReveals();
}

/* ---------- 6. Scroll-reveal animation ---------- */
// IntersectionObserver tells us when an element enters the viewport,
// WITHOUT listening to every scroll event (much better for performance).
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.12 }
);

function observeReveals() {
  document.querySelectorAll(".reveal:not(.visible)").forEach(function (el) {
    revealObserver.observe(el);
  });
}

/* ---------- 7. Event listeners ---------- */

// Live search — re-render the collection on every keystroke
searchInput.addEventListener("input", function (event) {
  searchQuery = event.target.value;
  renderCollection();
});

// Pressing Enter jumps down to the results
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
  }
});

// Genre filter pills (event delegation: one listener for all pills)
filterBar.addEventListener("click", function (event) {
  const pill = event.target.closest(".filter-pill");
  if (!pill) return;
  activeCategory = pill.dataset.genre;
  renderFilterBar();
  renderCollection();
});

// Category cards → pre-filter the collection and scroll to it
categoryGrid.addEventListener("click", function (event) {
  const card = event.target.closest(".category-card");
  if (!card) return;
  activeCategory = card.dataset.genre;
  renderFilterBar();
  renderCollection();
  document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
});

// Watchlist buttons live inside re-rendered cards, so we listen at the
// document level (delegation) instead of attaching listeners per button.
document.addEventListener("click", function (event) {
  const btn = event.target.closest(".watchlist-btn");
  if (!btn) return;
  btn.classList.toggle("added");
  btn.textContent = btn.classList.contains("added")
    ? "✓ In Watchlist"
    : "+ Watchlist";
});

// Mobile hamburger menu
hamburger.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile menu after tapping a link
navLinks.addEventListener("click", function (event) {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  }
});

// Give the navbar a glassy background once the user scrolls
window.addEventListener("scroll", function () {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ---------- 8. Data-driven static bits ---------- */
function hydrateStats() {
  document.getElementById("statTitles").textContent = animeData.length;
  document.getElementById("statGenres").textContent = getAllGenres().length;
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ---------- 9. Initialize the app ---------- */
function init() {
  renderTrending();
  renderCategories();
  renderFeatured();
  renderFilterBar();
  renderCollection();
  hydrateStats();
  observeReveals();
}

init();
