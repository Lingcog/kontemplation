import {
  CHANTS,
  LANGUAGE_META,
  LANGUAGE_ORDER,
} from "./data/chants.js";
import { PUBLIC_DOMAIN_LYRICS } from "./data/lyrics.js";
import { LOGIA_CARDS } from "./data/logia-cards.js";
import { BIBLIO_CATEGORIES, BIBLIOGRAPHY } from "./data/bibliography.js";
import { BIBLIO_CARDS } from "./data/biblio-cards.js";

// Base-sti: tom lokalt (http://localhost:5188), "/kontemplation" på GitHub Pages
const BASE_PATH = window.location.pathname.startsWith("/kontemplation")
  ? "/kontemplation"
  : "";

function withBase(p) {
  if (!p) return "";
  if (/^(https?:|data:|blob:)/.test(p)) return p;
  const clean = p.startsWith("/") ? p : `/${p}`;
  if (BASE_PATH && (clean === BASE_PATH || clean.startsWith(`${BASE_PATH}/`))) {
    return clean;
  }
  return `${BASE_PATH}${clean}`;
}

function stripBase(pathname) {
  let p = pathname || "/";
  if (BASE_PATH && p.startsWith(BASE_PATH)) {
    p = p.slice(BASE_PATH.length) || "/";
  }
  return p.replace(/\/+$/, "") || "/";
}

function restoreRedirectedPath() {
  const params = new URLSearchParams(window.location.search);
  const redirected = params.get("p");
  if (redirected) {
    const target = withBase(redirected.startsWith("/") ? redirected : `/${redirected}`);
    window.history.replaceState(null, "", target);
  }
}

const FAVORITES_KEY = "ooow_favorite_chants_v1";
const CUSTOM_LYRICS_KEY = "ooow_custom_lyrics_v1";
const STUDIES_KEY = "ooow_studies_v1";
const THOMAS_CIRCLE_KEY = "ooow_thomas_circle_v1";
const BIBLIO_NOTES_KEY = "ooow_biblio_notes_v1";

const DEFAULT_THOMAS_THEMES = [
  {
    id: "thomas-2-3",
    from: 2,
    to: 3,
    color: "#2D7A6D",
    title: "Søgen, suverænitet & det sande selv (Gnosis)",
    notes:
      "• Logion 2: Livsblik (fra rutine mod selvstændighed, frihed og søgen), hjertets forbundenhed og indre suverænitet (wuwei)\n• Logion 3: Abba, tid og rum — fra det indadvendte falske selv (persona/maske) til det ekspanderende sande selv\n• Mål: Gnosis om (1) det sande selv og (2) Abba — du er fuldt ud kendt af Gud",
  },
  {
    id: "thomas-6",
    from: 6,
    to: 6,
    color: "#8C6B32",
    title: "Gør ikke det du hader — Sandhed & indre lys",
    notes:
      "• Sandhed på græsk (alétheia): ikke glemme\n• At leve i løgn = at leve i glemsel, adskilt fra sin oprindelse\n• Sandhed / Himmelen: alt er åbenbaret — lys over løgn\n• Man lever indefra i overensstemmelse med sit indre lys — identitet er forankret i noget større",
  },
  {
    id: "thomas-7-9",
    from: 7,
    to: 9,
    color: "#D97724",
    title: "Formål: at forandre os (Alkymi)",
    notes:
      "• Formål: at forandre os\n• Alkymi — vi spiser løven\n• Gud ønsker at høste energi fra vores bevidsthed (vand) og væren (jord)",
  },
  {
    id: "thomas-9-11",
    from: 9,
    to: 11,
    color: "#C43428",
    title: "Den alkemiske ild",
    notes:
      "• Den alkemiske ild Jesus spreder i universet\n• Mål: rent lys",
  },
  {
    id: "thomas-11-15",
    from: 11,
    to: 15,
    color: "#7C3022",
    title: "Den indre rejse & Kilden",
    notes:
      "• Vi er på en indre rejse → forskellige stadier (Peter, Thomas)\n• Forbinde os med Kilden (indre lærer)",
  },
  {
    id: "thomas-15-23",
    from: 15,
    to: 23,
    color: "#D65A5A",
    title: "Gennem konflikt rettes vores blik mod Guds rige",
    notes:
      "• Gennem konflikt rettes vores blik mod Guds rige (ydre og indre manifestationer)\n• → Vi bliver én\n• → Står på egne ben\n• Unificatio: Materie ↔ Ånd → Højere dimensioner",
  },
  {
    id: "thomas-24-36",
    from: 24,
    to: 36,
    color: "#D4A71C",
    title: "At udsende lys som Jesu disciple",
    notes: "• Hvordan vi bør udsende lys som Jesu disciple",
  },
  {
    id: "thomas-73-75",
    from: 73,
    to: 75,
    color: "#2E78B8",
    title: "Apatisk religiøs tilstand (kritik)",
    notes:
      "• Apatisk religiøs tilstand blandt samfund (kritik)\n• Ikke nok der høster af sig selv\n• Ikke er tomme nok, så de søger andre steder → ind\n• Ikke er forenede, så de kan gå ind i brudekammeret",
  },
];

const BANDCAMP_ALBUM_ID = "3982509763";
const BANDCAMP_TRACK_IDS = {
  "created-world-creative-world-a-bridge-feat-laney-sullivan": "3396390450",
  "the-breezes-at-dawn-feat-rachel-pierce": "1447569518",
  "ask-with-your-body": "1349836013",
  "blessed-is-the-one": "4187605894",
  "ruach-abba-isa": "2188112048",
  "holy-beloved-one-feat-laney-sullivan": "2230959600",
  "when-i-awake": "2022932170",
  "abuna": "1170874318",
  "o-enlightened-one-feat-laney-sullivan": "2762938495",
  "i-have-come-into-this-world": "2667718570",
};

function getTrackSlug(track) {
  return track.url.replace(/\/+$/, "").split("/").pop();
}

const ALL_TRACKS = CHANTS.map((c) => ({
  ...c,
  slug: getTrackSlug(c),
  parentView: c.collection === "Between Two Worlds" ? "chants" : "songs",
}));

const TRACK_BY_SLUG = Object.fromEntries(ALL_TRACKS.map((t) => [t.slug, t]));

// Opdel i de to særskilte kilder fra contemplativewisdom.net/chants
const SONGS_DATA = ALL_TRACKS.filter((c) => c.parentView === "songs");
const CHANTS_DATA = ALL_TRACKS.filter((c) => c.parentView === "chants");

const ICONS = [
  {
    id: "meister-eckhart",
    title: "Meister Eckhart von Hochheim",
    src: "/assets/icons/01-meister-eckhart.jpg",
    description:
      "»Daz ouge dâ inne ich got sihe, ist daz selbe ouge, dâ inne got mich sihet.« — Det øje, hvormed jeg ser Gud, er det samme øje, hvormed Gud ser mig.",
  },
  {
    id: "kristus-pantokrator",
    title: "Kristus Pantokrator (Hagia Sophia)",
    src: "/assets/icons/02-kristus-pantokrator.jpg",
    description:
      "Byzantinsk guldmosaik fra Hagia Sophia med Kristus som Alhersker (IC XC) med velsignende hånd og evangeliebogen.",
  },
  {
    id: "den-hellige-treenighed",
    title: "Den Hellige Treenighed (Andrei Rublev)",
    src: "/assets/icons/03-den-hellige-treenighed.jpg",
    description:
      "Andrei Rublevs berømte ikon Troitsa (Den Hellige Treenighed), som viser de tre engle ved Mamres ege i stille fællesskab omkring nadverbordet.",
  },
  {
    id: "kosmisk-beroering",
    title: "Kosmisk Berøring & Indre Stilhed",
    src: "/assets/icons/04-kosmisk-beroering.jpg",
    description:
      "Kontemplativt billede af nærvær, berøring og stille fordybelse under stjernehimlens kosmiske spiral.",
  },
];

const appState = {
  view: "home",
  favorites: loadFavorites(),
  customLyrics: loadCustomLyrics(),
  selectedIconIndex: 0,
  activeTrackSlug: null,
  playerTrackSlug: null,
  playerMinimized: false,
};

let songsViewCtrl = null;
let chantsViewCtrl = null;

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...appState.favorites]));
  } catch {
    // Ignorér fejl hvis privat browsing blokerer localStorage
  }
}

function loadCustomLyrics() {
  try {
    const raw = localStorage.getItem(CUSTOM_LYRICS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCustomLyrics() {
  try {
    localStorage.setItem(
      CUSTOM_LYRICS_KEY,
      JSON.stringify(appState.customLyrics)
    );
  } catch {
    // Ignorér fejl hvis privat browsing blokerer localStorage
  }
}

function getTrackLyrics(track) {
  const custom = appState.customLyrics[track.slug];
  const preset = PUBLIC_DOMAIN_LYRICS[track.slug];

  if (custom && typeof custom.original === "string" && custom.original.trim()) {
    return {
      original: custom.original,
      source: "Din personlige sangbog (gemt lokalt)",
      isCustom: true,
      hasPreset: Boolean(preset),
    };
  }

  if (preset) {
    return {
      original: preset.original,
      source: preset.source,
      isCustom: false,
      hasPreset: true,
    };
  }

  return {
    original: "",
    source: "",
    isCustom: false,
    hasPreset: false,
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLanguageCounts(items) {
  const counts = { all: items.length };
  for (const lang of LANGUAGE_ORDER) {
    counts[lang] = items.filter((c) => c.languages.includes(lang)).length;
  }
  return counts;
}

const VIEW_ROUTES = {
  home: "/",
  songs: "/sange",
  chants: "/vekselsange",
  icons: "/ikoner",
  studies: "/studier",
  bibliography: "/bibliografi",
};

const ROUTE_TO_VIEW = Object.fromEntries(
  Object.entries(VIEW_ROUTES).map(([view, route]) => [route, view])
);

function getTrackPath(track) {
  const base = track.parentView === "chants" ? "/vekselsange" : "/sange";
  return `${base}/${track.slug}`;
}

function navigateFromLocation() {
  const cleanPath = stripBase(window.location.pathname);

  if (ROUTE_TO_VIEW[cleanPath]) {
    setView(ROUTE_TO_VIEW[cleanPath], { pushUrl: false });
    return;
  }

  const studyMatch = cleanPath.match(/^\/studier\/([^/]+)$/);
  if (studyMatch) {
    const tabSlug = decodeURIComponent(studyMatch[1]);
    setView("studies", { pushUrl: false });
    selectStudyTabBySlug(tabSlug, { pushUrl: false });
    return;
  }

  const biblioMatch = cleanPath.match(/^\/bibliografi\/([^/]+)$/);
  if (biblioMatch) {
    const slug = decodeURIComponent(biblioMatch[1]);
    if (BIBLIO_BY_SLUG[slug]) {
      openBiblioDetail(slug, { pushUrl: false });
      return;
    }
  }

  const match = cleanPath.match(/^\/(sange|vekselsange)\/([^/]+)$/);
  if (match) {
    const slug = decodeURIComponent(match[2]);
    if (TRACK_BY_SLUG[slug]) {
      openTrackDetail(slug, { pushUrl: false });
      return;
    }
  }

  setView("home", { pushUrl: false });
}

/* Navigation */
function setView(viewName, { pushUrl = true } = {}) {
  const validView = VIEW_ROUTES[viewName] ? viewName : "home";
  appState.view = validView;
  appState.activeTrackSlug = null;

  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("is-active", el.id === `view-${validView}`);
  });

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === validView);
  });

  if (pushUrl) {
    const targetPath = withBase(VIEW_ROUTES[validView]);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view: validView }, "", targetPath);
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Vedvarende officiel afspiller (SoundCloud & Bandcamp) */
function getEmbedMarkup(track, { autoPlay = false } = {}) {
  if (track.platform === "SoundCloud") {
    const numericId = track.id.replace(/^sc-/, "");
    const apiTrackUrl = encodeURIComponent(
      `https://api.soundcloud.com/tracks/${numericId}`
    );
    const src = `https://w.soundcloud.com/player/?url=${apiTrackUrl}&color=%23c39a19&auto_play=${autoPlay ? "true" : "false"}&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false`;
    return `<iframe class="player-iframe-sc" scrolling="no" frameborder="no" allow="autoplay" title="${escapeHtml(track.title)}" src="${src}"></iframe>`;
  }

  const bcTrackId = BANDCAMP_TRACK_IDS[track.slug];
  const trackParam = bcTrackId ? `/track=${bcTrackId}` : "";
  const src = `https://bandcamp.com/EmbeddedPlayer/album=${BANDCAMP_ALBUM_ID}/size=small/bgcol=fbf6ee/linkcol=c39a19${trackParam}/transparent=true/`;
  return `<iframe class="player-iframe-bc" seamless title="${escapeHtml(track.title)}" src="${src}"><a href="${escapeHtml(track.url)}">${escapeHtml(track.title)}</a></iframe>`;
}

function loadTrackInPlayer(track, { expand = true, autoPlay = false } = {}) {
  const dock = document.getElementById("persistent-player");
  const titleEl = document.getElementById("player-track-title");
  const platformEl = document.getElementById("player-track-platform");
  const frameWrap = document.getElementById("player-frame-wrap");
  if (!dock || !frameWrap) return;

  if (appState.playerTrackSlug !== track.slug || autoPlay) {
    appState.playerTrackSlug = track.slug;
    frameWrap.innerHTML = getEmbedMarkup(track, { autoPlay });
  }

  if (titleEl) titleEl.textContent = track.title;
  if (platformEl) platformEl.textContent = track.platform;

  dock.classList.remove("hidden");
  if (expand) {
    setPlayerMinimized(false);
  }

  updateDetailPlayButton();
}

function setPlayerMinimized(minimized) {
  appState.playerMinimized = minimized;
  const dock = document.getElementById("persistent-player");
  const minBtn = document.getElementById("player-minimize-btn");
  if (dock) dock.classList.toggle("is-minimized", minimized);
  if (minBtn) {
    minBtn.textContent = minimized ? "Vis afspiller" : "Minimer";
    minBtn.setAttribute("aria-expanded", String(!minimized));
  }
}

function closePersistentPlayer() {
  const dock = document.getElementById("persistent-player");
  const frameWrap = document.getElementById("player-frame-wrap");
  appState.playerTrackSlug = null;
  appState.playerMinimized = false;
  if (frameWrap) frameWrap.innerHTML = "";
  if (dock) {
    dock.classList.add("hidden");
    dock.classList.remove("is-minimized");
  }
  updateDetailPlayButton();
}

function updateDetailPlayButton() {
  const btn = document.getElementById("detail-play-inline-btn");
  if (!btn || !appState.activeTrackSlug) return;

  if (appState.playerTrackSlug === appState.activeTrackSlug) {
    btn.textContent = appState.playerMinimized
      ? "▶ Vis afspiller øverst"
      : "▶ Afspil her på siden";
  } else if (appState.playerTrackSlug) {
    btn.textContent = "▶ Skift afspiller til denne sang";
  } else {
    btn.textContent = "▶ Afspil her på siden";
  }
}

function initPlayerEvents() {
  document
    .getElementById("player-minimize-btn")
    ?.addEventListener("click", () => {
      setPlayerMinimized(!appState.playerMinimized);
      updateDetailPlayButton();
    });

  document
    .getElementById("player-close-btn")
    ?.addEventListener("click", closePersistentPlayer);

  document
    .getElementById("player-track-btn")
    ?.addEventListener("click", () => {
      if (appState.playerTrackSlug) {
        openTrackDetail(appState.playerTrackSlug);
      }
    });
}

/* Åbn dedikeret tekstside for en sang/vekselsang */
function openTrackDetail(slug, { pushUrl = true } = {}) {
  const track = TRACK_BY_SLUG[slug];
  if (!track) {
    setView("songs");
    return;
  }

  appState.view = "song-detail";
  appState.activeTrackSlug = slug;

  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("is-active", el.id === "view-song-detail");
  });

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === track.parentView);
  });

  if (pushUrl) {
    const targetPath = withBase(getTrackPath(track));
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view: "song-detail", slug }, "", targetPath);
    }
  }

  // Indlæs automatisk i afspilleren, hvis der ikke allerede kører en anden sang i baggrunden
  if (!appState.playerTrackSlug) {
    loadTrackInPlayer(track, { expand: true });
  }

  renderTrackDetail(track);
  updateDetailPlayButton();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderTrackDetail(track, { showEditor = false, statusMsg = "" } = {}) {
  const backBtn = document.getElementById("detail-back-btn");
  const favBtn = document.getElementById("detail-fav-btn");
  const eyebrow = document.getElementById("detail-eyebrow");
  const titleEl = document.getElementById("detail-title");
  const noteEl = document.getElementById("detail-note");
  const badgesEl = document.getElementById("detail-badges");
  const extLink = document.getElementById("detail-external-link");
  const durEl = document.getElementById("detail-duration");
  const displayWrap = document.getElementById("detail-lyrics-display");
  const editorForm = document.getElementById("detail-lyrics-editor");
  const sourceEl = document.getElementById("detail-lyrics-source");
  const columnsEl = document.getElementById("detail-lyrics-columns");
  const emptyEl = document.getElementById("detail-empty-lyrics");
  const originalPre = document.getElementById("detail-original-text");
  const editorOriginal = document.getElementById("editor-original");
  const resetBtn = document.getElementById("editor-reset-btn");
  const statusEl = document.getElementById("detail-save-status");

  if (backBtn) {
    backBtn.textContent =
      track.parentView === "chants"
        ? "← Tilbage til Vekselsange"
        : "← Tilbage til Sange";
  }

  const isFav = appState.favorites.has(track.id);
  if (favBtn) {
    favBtn.textContent = isFav ? "★ Favorit" : "☆ Favorit";
    favBtn.classList.toggle("is-active", isFav);
    favBtn.setAttribute("aria-pressed", String(isFav));
  }

  if (eyebrow) eyebrow.textContent = `${track.collection} · ${track.platform}`;
  if (titleEl) titleEl.textContent = track.title;

  if (noteEl) {
    noteEl.textContent = track.note || "";
    noteEl.classList.toggle("hidden", !track.note);
  }

  if (badgesEl) {
    badgesEl.innerHTML = track.languages
      .map((lang) => `<span class="badge badge-lang">${escapeHtml(lang)}</span>`)
      .join("");
  }

  if (extLink) {
    extLink.href = track.url;
    extLink.textContent = `Åbn eksternt på ${track.platform} ↗`;
  }

  if (durEl) {
    durEl.textContent = track.duration ? `Varighed: ${track.duration}` : "";
  }

  const lyrics = getTrackLyrics(track);

  if (displayWrap) displayWrap.classList.toggle("hidden", showEditor);
  if (editorForm) editorForm.classList.toggle("hidden", !showEditor);

  if (showEditor) {
    if (editorOriginal) editorOriginal.value = lyrics.original;
    if (resetBtn) {
      resetBtn.classList.toggle("hidden", !(lyrics.isCustom && lyrics.hasPreset));
    }
  } else {
    const hasText = Boolean(lyrics.original.trim());
    if (columnsEl) columnsEl.classList.toggle("hidden", !hasText);
    if (emptyEl) emptyEl.classList.toggle("hidden", hasText);
    if (sourceEl) {
      sourceEl.textContent = lyrics.source || "";
      sourceEl.classList.toggle("hidden", !hasText || !lyrics.source);
    }
    if (originalPre) originalPre.textContent = lyrics.original;
  }

  if (statusEl) statusEl.textContent = statusMsg;
}

function initDetailEvents() {
  document
    .getElementById("detail-play-inline-btn")
    ?.addEventListener("click", () => {
      const track = TRACK_BY_SLUG[appState.activeTrackSlug];
      if (!track) return;
      loadTrackInPlayer(track, { expand: true, autoPlay: true });
    });

  document.getElementById("detail-back-btn")?.addEventListener("click", () => {
    const track = TRACK_BY_SLUG[appState.activeTrackSlug];
    setView(track ? track.parentView : "songs");
  });

  document.getElementById("detail-fav-btn")?.addEventListener("click", () => {
    const track = TRACK_BY_SLUG[appState.activeTrackSlug];
    if (!track) return;
    if (appState.favorites.has(track.id)) {
      appState.favorites.delete(track.id);
    } else {
      appState.favorites.add(track.id);
    }
    saveFavorites();
    songsViewCtrl?.renderList();
    chantsViewCtrl?.renderList();
    renderTrackDetail(track);
  });

  document.getElementById("detail-edit-btn")?.addEventListener("click", () => {
    const track = TRACK_BY_SLUG[appState.activeTrackSlug];
    if (!track) return;
    renderTrackDetail(track, { showEditor: true });
    document.getElementById("editor-original")?.focus();
  });

  document.getElementById("editor-cancel-btn")?.addEventListener("click", () => {
    const track = TRACK_BY_SLUG[appState.activeTrackSlug];
    if (!track) return;
    renderTrackDetail(track, { showEditor: false });
  });

  document.getElementById("editor-reset-btn")?.addEventListener("click", () => {
    const track = TRACK_BY_SLUG[appState.activeTrackSlug];
    if (!track) return;
    delete appState.customLyrics[track.slug];
    saveCustomLyrics();
    songsViewCtrl?.renderList();
    chantsViewCtrl?.renderList();
    renderTrackDetail(track, {
      showEditor: false,
      statusMsg: "Standardtekst gendannet.",
    });
  });

  document
    .getElementById("detail-lyrics-editor")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      const track = TRACK_BY_SLUG[appState.activeTrackSlug];
      if (!track) return;

      const text = (
        document.getElementById("editor-original")?.value || ""
      ).trim();

      if (text) {
        appState.customLyrics[track.slug] = {
          title: track.title,
          original: text,
          updatedAt: new Date().toISOString(),
        };
      } else {
        delete appState.customLyrics[track.slug];
      }

      saveCustomLyrics();
      songsViewCtrl?.renderList();
      chantsViewCtrl?.renderList();
      renderTrackDetail(track, {
        showEditor: false,
        statusMsg: "Gemt i din lokale sangbog.",
      });
    });

  document
    .getElementById("export-songbook-btn")
    ?.addEventListener("click", () => {
      const payload = {
        app: "The Oriental Orthodox Order in the West",
        exportedAt: new Date().toISOString(),
        customLyrics: appState.customLyrics,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "min-sangbog-ooow.json";
      a.click();
      URL.revokeObjectURL(url);
    });
}

/* Genbrugelig visning til Sange (SoundCloud) og Vekselsange (Bandcamp) */
function createTrackView({ prefix, items, singular, plural }) {
  const state = {
    selectedLanguage: "all",
    sortMode: "grouped",
    search: "",
    onlyFavorites: false,
  };

  const els = {
    pills: document.getElementById(`${prefix}-language-pills`),
    search: document.getElementById(`${prefix}-search-input`),
    sort: document.getElementById(`${prefix}-sort-mode`),
    favToggle: document.getElementById(`${prefix}-favorites-toggle`),
    favCount: document.getElementById(`${prefix}-fav-count`),
    summary: document.getElementById(`${prefix}-results-summary`),
    reset: document.getElementById(`${prefix}-reset-filters`),
    container: document.getElementById(`${prefix}-container`),
  };

  function renderPills() {
    if (!els.pills) return;
    const counts = getLanguageCounts(items);
    const pillItems = [
      { key: "all", label: "Alle sprog", count: counts.all },
      ...LANGUAGE_ORDER.filter((lang) => counts[lang] > 0).map((lang) => ({
        key: lang,
        label: LANGUAGE_META[lang].label,
        count: counts[lang],
      })),
    ];

    els.pills.innerHTML = pillItems
      .map(
        (item) => `
        <button
          type="button"
          role="tab"
          aria-selected="${state.selectedLanguage === item.key}"
          class="lang-pill ${state.selectedLanguage === item.key ? "is-active" : ""}"
          data-lang-pill="${escapeHtml(item.key)}"
        >
          <span>${escapeHtml(item.label)}</span>
          <span class="lang-pill-count">(${item.count})</span>
        </button>
      `
      )
      .join("");

    els.pills.querySelectorAll("[data-lang-pill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedLanguage = btn.dataset.langPill;
        renderPills();
        renderList();
      });
    });
  }

  function getFiltered() {
    const query = state.search.trim().toLowerCase();
    return items.filter((track) => {
      if (
        state.selectedLanguage !== "all" &&
        !track.languages.includes(state.selectedLanguage)
      ) {
        return false;
      }
      if (state.onlyFavorites && !appState.favorites.has(track.id)) {
        return false;
      }
      if (query) {
        const lyrics = getTrackLyrics(track);
        const haystack = [
          track.title,
          track.collection,
          track.platform,
          track.note || "",
          lyrics.original || "",
          ...track.languages,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function renderCard(track) {
    const isFav = appState.favorites.has(track.id);
    const hasLyrics = Boolean(getTrackLyrics(track).original.trim());
    const langBadges = track.languages
      .map((lang) => `<span class="badge badge-lang">${escapeHtml(lang)}</span>`)
      .join("");

    return `
      <li class="chant-item">
        <a
          href="${escapeHtml(withBase(getTrackPath(track)))}"
          data-open-track="${escapeHtml(track.slug)}"
          class="chant-link"
        >
          <div class="chant-title-row">
            <span class="chant-title">${escapeHtml(track.title)}</span>
            <span class="chant-external" aria-hidden="true">→</span>
          </div>
          ${track.note ? `<span class="chant-note">${escapeHtml(track.note)}</span>` : ""}
          <div class="chant-meta-row">
            ${langBadges}
            ${hasLyrics ? `<span class="badge badge-lyrics">Tekst</span>` : ""}
            <span class="badge badge-platform">${escapeHtml(track.platform)}</span>
            ${track.duration ? `<span class="badge-duration">${escapeHtml(track.duration)}</span>` : ""}
          </div>
        </a>
        <button
          type="button"
          class="fav-btn ${isFav ? "is-fav" : ""}"
          data-fav-id="${escapeHtml(track.id)}"
          aria-label="${isFav ? "Fjern fra favoritter" : "Gem som favorit"}"
          title="${isFav ? "Fjern fra favoritter" : "Gem som favorit"}"
        >
          ${isFav ? "★" : "☆"}
        </button>
      </li>
    `;
  }

  function syncInputs() {
    if (els.search) els.search.value = state.search;
    if (els.sort) els.sort.value = state.sortMode;
    if (els.favToggle) {
      els.favToggle.classList.toggle("is-active", state.onlyFavorites);
      els.favToggle.setAttribute("aria-pressed", String(state.onlyFavorites));
    }
  }

  function renderList() {
    const localFavCount = items.filter((t) => appState.favorites.has(t.id)).length;
    if (els.favCount) els.favCount.textContent = String(localFavCount);

    const filtered = getFiltered();
    const hasActiveFilters =
      state.selectedLanguage !== "all" ||
      state.onlyFavorites ||
      state.search.trim().length > 0;

    if (els.reset) els.reset.classList.toggle("hidden", !hasActiveFilters);
    if (els.summary) {
      const noun = filtered.length === 1 ? singular : plural;
      els.summary.textContent = `Viser ${filtered.length} ${noun}`;
    }

    if (!els.container) return;

    if (filtered.length === 0) {
      els.container.innerHTML = `
        <div class="empty-state">
          <h3>Ingen ${escapeHtml(plural)} fundet</h3>
          <p>Prøv et andet søgeord eller nulstil dine filtre.</p>
        </div>
      `;
      return;
    }

    if (state.sortMode === "alpha" || state.selectedLanguage !== "all") {
      const sorted = [...filtered].sort((a, b) =>
        a.title.localeCompare(b.title, "da")
      );

      if (state.selectedLanguage !== "all") {
        const meta = LANGUAGE_META[state.selectedLanguage];
        els.container.innerHTML = `
          <section class="language-group">
            <div class="language-group-header">
              <div>
                <h2 class="language-group-title">${escapeHtml(meta.label)}</h2>
                <p class="language-group-sub">${escapeHtml(meta.subtitle)}</p>
              </div>
              <span class="language-group-badge">${sorted.length} ${sorted.length === 1 ? singular : plural}</span>
            </div>
            <ul class="chant-list">
              ${sorted.map(renderCard).join("")}
            </ul>
          </section>
        `;
      } else {
        els.container.innerHTML = `
          <ul class="chant-list">
            ${sorted.map(renderCard).join("")}
          </ul>
        `;
      }
    } else {
      const sections = [];
      for (const lang of LANGUAGE_ORDER) {
        const group = filtered
          .filter((c) => c.languages.includes(lang))
          .sort((a, b) => a.title.localeCompare(b.title, "da"));
        if (group.length === 0) continue;

        const meta = LANGUAGE_META[lang];
        sections.push(`
          <section class="language-group">
            <div class="language-group-header">
              <div>
                <h2 class="language-group-title">${escapeHtml(meta.label)}</h2>
                <p class="language-group-sub">${escapeHtml(meta.subtitle)}</p>
              </div>
              <span class="language-group-badge">${group.length} ${group.length === 1 ? singular : plural}</span>
            </div>
            <ul class="chant-list">
              ${group.map(renderCard).join("")}
            </ul>
          </section>
        `);
      }
      els.container.innerHTML = sections.join("");
    }

    els.container.querySelectorAll("[data-open-track]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        openTrackDetail(link.dataset.openTrack);
      });
    });

    els.container.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.favId;
        if (appState.favorites.has(id)) {
          appState.favorites.delete(id);
        } else {
          appState.favorites.add(id);
        }
        saveFavorites();
        renderList();
      });
    });
  }

  function bindEvents() {
    els.search?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderList();
    });

    els.sort?.addEventListener("change", (e) => {
      state.sortMode = e.target.value;
      renderList();
    });

    els.favToggle?.addEventListener("click", () => {
      state.onlyFavorites = !state.onlyFavorites;
      syncInputs();
      renderList();
    });

    els.reset?.addEventListener("click", () => {
      state.selectedLanguage = "all";
      state.search = "";
      state.onlyFavorites = false;
      syncInputs();
      renderPills();
      renderList();
    });
  }

  function openWithLanguage(lang) {
    state.selectedLanguage = lang;
    state.search = "";
    state.onlyFavorites = false;
    syncInputs();
    renderPills();
    renderList();
  }

  bindEvents();
  syncInputs();
  renderPills();
  renderList();

  return { openWithLanguage, renderList };
}

/* Forside */
function renderHome(songsView) {
  const songsCountEl = document.getElementById("home-songs-count");
  const chantsCountEl = document.getElementById("home-chants-count");
  if (songsCountEl) songsCountEl.textContent = String(SONGS_DATA.length);
  if (chantsCountEl) chantsCountEl.textContent = String(CHANTS_DATA.length);

  const counts = getLanguageCounts(SONGS_DATA);
  const grid = document.getElementById("home-language-grid");
  if (!grid) return;

  grid.innerHTML = LANGUAGE_ORDER.map((lang) => {
    const meta = LANGUAGE_META[lang];
    const count = counts[lang] || 0;
    const labelCount = count === 1 ? "1 sang" : `${count} sange`;
    return `
      <button type="button" class="language-card" data-open-lang="${escapeHtml(lang)}">
        <div class="language-card-top">
          <span class="language-card-name">${escapeHtml(meta.label)}</span>
          <span class="language-card-count">${labelCount}</span>
        </div>
        <span class="language-card-sub">${escapeHtml(meta.subtitle)}</span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-open-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      songsView.openWithLanguage(btn.dataset.openLang);
      setView("songs");
    });
  });
}

/* Ikoner */
function initIconsDropdown() {
  const select = document.getElementById("icon-select");
  if (!select) return;

  select.innerHTML = ICONS.map(
    (icon, idx) =>
      `<option value="${idx}">${idx + 1}. ${escapeHtml(icon.title)}</option>`
  ).join("");

  select.addEventListener("change", (e) => {
    appState.selectedIconIndex = Number(e.target.value) || 0;
    renderSelectedIcon();
  });

  document.getElementById("icon-prev-btn")?.addEventListener("click", () => {
    appState.selectedIconIndex =
      (appState.selectedIconIndex - 1 + ICONS.length) % ICONS.length;
    renderSelectedIcon();
  });

  document.getElementById("icon-next-btn")?.addEventListener("click", () => {
    appState.selectedIconIndex = (appState.selectedIconIndex + 1) % ICONS.length;
    renderSelectedIcon();
  });

  const openLightbox = () => {
    const icon = ICONS[appState.selectedIconIndex];
    const lb = document.getElementById("icon-lightbox");
    const lbImg = document.getElementById("icon-lightbox-img");
    const lbTitle = document.getElementById("icon-lightbox-title");
    if (!lb || !lbImg || !lbTitle) return;
    lbImg.src = withBase(icon.src);
    lbImg.alt = icon.title;
    lbTitle.textContent = icon.title;
    lb.classList.remove("hidden");
  };

  const closeLightbox = () => {
    document.getElementById("icon-lightbox")?.classList.add("hidden");
  };

  document
    .getElementById("icon-fullscreen-btn")
    ?.addEventListener("click", openLightbox);
  document
    .getElementById("icon-display-img")
    ?.addEventListener("click", openLightbox);
  document
    .getElementById("icon-lightbox-close")
    ?.addEventListener("click", closeLightbox);
  document.getElementById("icon-lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "icon-lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  renderSelectedIcon();
}

function renderSelectedIcon() {
  const icon = ICONS[appState.selectedIconIndex] || ICONS[0];
  const select = document.getElementById("icon-select");
  const img = document.getElementById("icon-display-img");
  const title = document.getElementById("icon-display-title");
  const desc = document.getElementById("icon-display-desc");
  const counter = document.getElementById("icon-counter");

  if (select) select.value = String(appState.selectedIconIndex);
  if (img) {
    img.src = withBase(icon.src);
    img.alt = icon.title;
  }
  if (title) title.textContent = icon.title;
  if (desc) desc.textContent = icon.description;
  if (counter) {
    counter.textContent = `${appState.selectedIconIndex + 1} / ${ICONS.length}`;
  }
}

/* Studier (Bogopsummeringer, visuelle notater & andet) */
const STUDY_TYPE_LABELS = {
  book: "Bogopsummering",
  visual: "Visuelt notat",
  other: "Andet",
};

function slugifyDa(str) {
  return String(str)
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "emne";
}

function loadStudiesData() {
  const fallback = {
    tabs: [{ id: "thomasevangeliet", name: "Thomasevangeliet" }],
    notes: [],
  };
  try {
    const raw = localStorage.getItem(STUDIES_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.tabs) || parsed.tabs.length === 0) {
      return fallback;
    }
    if (!parsed.tabs.some((t) => t.id === "thomasevangeliet")) {
      parsed.tabs.unshift({ id: "thomasevangeliet", name: "Thomasevangeliet" });
    }
    return {
      tabs: parsed.tabs,
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
    };
  } catch {
    return fallback;
  }
}

const studiesState = {
  data: loadStudiesData(),
  activeTabId: "thomasevangeliet",
  typeFilter: "all",
  editingNoteId: null,
  draftImageDataUrl: "",
};

function saveStudiesData() {
  try {
    localStorage.setItem(STUDIES_KEY, JSON.stringify(studiesState.data));
    return true;
  } catch {
    const statusEl = document.getElementById("studies-status");
    if (statusEl) {
      statusEl.textContent =
        "Kunne ikke gemme (browserens lokale lager er fyldt — eksportér evt. backup).";
    }
    return false;
  }
}

function selectStudyTabBySlug(tabId, { pushUrl = true } = {}) {
  const exists = studiesState.data.tabs.some((t) => t.id === tabId);
  studiesState.activeTabId = exists
    ? tabId
    : studiesState.data.tabs[0].id;

  if (pushUrl && appState.view === "studies") {
    const targetPath = withBase(`/studier/${studiesState.activeTabId}`);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(
        { view: "studies", tab: studiesState.activeTabId },
        "",
        targetPath
      );
    }
  }

  renderStudiesSubtabs();
  renderStudiesNotes();
  toggleThomasCircleVisibility();
}

function renderStudiesSubtabs() {
  const wrap = document.getElementById("studies-subtabs");
  if (!wrap) return;

  wrap.innerHTML = studiesState.data.tabs
    .map((tab) => {
      const count = studiesState.data.notes.filter(
        (n) => n.tabId === tab.id
      ).length;
      const isActive = tab.id === studiesState.activeTabId;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="lang-pill ${isActive ? "is-active" : ""}"
          data-study-tab="${escapeHtml(tab.id)}"
        >
          <span>${escapeHtml(tab.name)}</span>
          <span class="lang-pill-count">(${count})</span>
        </button>
      `;
    })
    .join("");

  wrap.querySelectorAll("[data-study-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeStudyForm();
      selectStudyTabBySlug(btn.dataset.studyTab, { pushUrl: true });
    });
  });
}

function openLightboxWithImage(src, title) {
  const lb = document.getElementById("icon-lightbox");
  const lbImg = document.getElementById("icon-lightbox-img");
  const lbTitle = document.getElementById("icon-lightbox-title");
  if (!lb || !lbImg || !lbTitle) return;
  lbImg.src = withBase(src);
  lbImg.alt = title;
  lbTitle.textContent = title;
  lb.classList.remove("hidden");
}

function renderStudiesNotes() {
  const list = document.getElementById("studies-notes-list");
  if (!list) return;

  const activeTab = studiesState.data.tabs.find(
    (t) => t.id === studiesState.activeTabId
  );

  const notes = studiesState.data.notes
    .filter((n) => n.tabId === studiesState.activeTabId)
    .filter(
      (n) =>
        studiesState.typeFilter === "all" ||
        n.type === studiesState.typeFilter
    )
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));

  if (notes.length === 0) {
    const tabName = activeTab ? activeTab.name : "denne underfane";
    list.innerHTML = `
      <div class="empty-state">
        <h3>Ingen notater under ${escapeHtml(tabName)} endnu</h3>
        <p>
          Klik på <strong>+ Tilføj notat</strong> for at gemme en bogopsummering,
          et visuelt notat (billede) eller en refleksion.
        </p>
      </div>
    `;
    return;
  }

  list.innerHTML = notes
    .map((note) => {
      const typeLabel = STUDY_TYPE_LABELS[note.type] || "Andet";
      const dateStr = note.updatedAt
        ? new Date(note.updatedAt).toLocaleDateString("da-DK", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "";

      return `
        <article class="study-note-card">
          <div class="study-note-head">
            <div>
              <span class="badge badge-lang">${escapeHtml(typeLabel)}</span>
              <h2 class="study-note-title">${escapeHtml(note.title)}</h2>
              ${note.source ? `<p class="study-note-source">${escapeHtml(note.source)}</p>` : ""}
            </div>
            <div class="study-note-actions">
              <button type="button" class="link-btn" data-edit-note="${escapeHtml(note.id)}">Redigér</button>
              <button type="button" class="link-btn" data-delete-note="${escapeHtml(note.id)}">Slet</button>
            </div>
          </div>
          ${
            note.image
              ? `<div class="study-note-image-wrap">
                  <img
                    src="${note.image}"
                    alt="${escapeHtml(note.title)}"
                    class="study-note-image"
                    data-zoom-note="${escapeHtml(note.id)}"
                  />
                </div>`
              : ""
          }
          ${note.body ? `<p class="study-note-body">${escapeHtml(note.body)}</p>` : ""}
          ${dateStr ? `<div class="study-note-date">Opdateret ${escapeHtml(dateStr)}</div>` : ""}
        </article>
      `;
    })
    .join("");

  list.querySelectorAll("[data-edit-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const note = studiesState.data.notes.find(
        (n) => n.id === btn.dataset.editNote
      );
      if (note) openStudyForm(note);
    });
  });

  list.querySelectorAll("[data-delete-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!window.confirm("Vil du slette dette notat?")) return;
      studiesState.data.notes = studiesState.data.notes.filter(
        (n) => n.id !== btn.dataset.deleteNote
      );
      saveStudiesData();
      renderStudiesSubtabs();
      renderStudiesNotes();
    });
  });

  list.querySelectorAll("[data-zoom-note]").forEach((img) => {
    img.addEventListener("click", () => {
      const note = studiesState.data.notes.find(
        (n) => n.id === img.dataset.zoomNote
      );
      if (note && note.image) {
        openLightboxWithImage(note.image, note.title);
      }
    });
  });
}

function openStudyForm(existingNote = null) {
  const form = document.getElementById("study-note-form");
  const heading = document.getElementById("study-form-heading");
  const tabBadge = document.getElementById("study-form-tab-badge");
  const typeEl = document.getElementById("study-input-type");
  const titleEl = document.getElementById("study-input-title");
  const sourceEl = document.getElementById("study-input-source");
  const bodyEl = document.getElementById("study-input-body");
  const fileEl = document.getElementById("study-input-image");

  if (!form) return;

  const activeTab = studiesState.data.tabs.find(
    (t) => t.id === studiesState.activeTabId
  );

  studiesState.editingNoteId = existingNote ? existingNote.id : null;
  studiesState.draftImageDataUrl = existingNote?.image || "";

  if (heading) heading.textContent = existingNote ? "Redigér notat" : "Nyt notat";
  if (tabBadge) tabBadge.textContent = activeTab ? activeTab.name : "Studier";
  if (typeEl) typeEl.value = existingNote?.type || "book";
  if (titleEl) titleEl.value = existingNote?.title || "";
  if (sourceEl) sourceEl.value = existingNote?.source || "";
  if (bodyEl) bodyEl.value = existingNote?.body || "";
  if (fileEl) fileEl.value = "";

  updateStudyImagePreview();
  form.classList.remove("hidden");
  titleEl?.focus();
}

function closeStudyForm() {
  const form = document.getElementById("study-note-form");
  studiesState.editingNoteId = null;
  studiesState.draftImageDataUrl = "";
  if (form) form.classList.add("hidden");
}

function updateStudyImagePreview() {
  const wrap = document.getElementById("study-image-preview-wrap");
  const img = document.getElementById("study-image-preview");
  if (!wrap || !img) return;
  if (studiesState.draftImageDataUrl) {
    img.src = studiesState.draftImageDataUrl;
    wrap.classList.remove("hidden");
  } else {
    img.src = "";
    wrap.classList.add("hidden");
  }
}

function compressImageFile(file, maxDim = 1280) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function initStudies() {
  renderStudiesSubtabs();
  renderStudiesNotes();

  document
    .getElementById("studies-add-tab-btn")
    ?.addEventListener("click", () => {
      const name = window.prompt(
        "Navn på ny underfane (f.eks. en bog eller et emne):"
      );
      if (!name || !name.trim()) return;
      const cleanName = name.trim();
      const baseSlug = slugifyDa(cleanName);
      let id = baseSlug;
      let counter = 2;
      while (studiesState.data.tabs.some((t) => t.id === id)) {
        id = `${baseSlug}-${counter++}`;
      }
      studiesState.data.tabs.push({ id, name: cleanName });
      saveStudiesData();
      selectStudyTabBySlug(id, { pushUrl: true });
    });

  document
    .getElementById("studies-new-note-btn")
    ?.addEventListener("click", () => openStudyForm(null));

  document
    .getElementById("study-cancel-btn")
    ?.addEventListener("click", closeStudyForm);

  document
    .getElementById("studies-type-filters")
    ?.querySelectorAll("[data-study-type]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        studiesState.typeFilter = btn.dataset.studyType;
        document
          .querySelectorAll("[data-study-type]")
          .forEach((b) =>
            b.classList.toggle(
              "is-active",
              b.dataset.studyType === studiesState.typeFilter
            )
          );
        renderStudiesNotes();
      });
    });

  document
    .getElementById("study-input-image")
    ?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        studiesState.draftImageDataUrl = await compressImageFile(file);
        updateStudyImagePreview();
      } catch {
        // Ignorér ugyldig billedfil
      }
    });

  document
    .getElementById("study-remove-image-btn")
    ?.addEventListener("click", () => {
      studiesState.draftImageDataUrl = "";
      const fileEl = document.getElementById("study-input-image");
      if (fileEl) fileEl.value = "";
      updateStudyImagePreview();
    });

  document
    .getElementById("study-note-form")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      const type = document.getElementById("study-input-type")?.value || "book";
      const title = (
        document.getElementById("study-input-title")?.value || ""
      ).trim();
      const source = (
        document.getElementById("study-input-source")?.value || ""
      ).trim();
      const body = (
        document.getElementById("study-input-body")?.value || ""
      ).trim();

      if (!title) return;

      const now = new Date().toISOString();
      if (studiesState.editingNoteId) {
        const idx = studiesState.data.notes.findIndex(
          (n) => n.id === studiesState.editingNoteId
        );
        if (idx >= 0) {
          studiesState.data.notes[idx] = {
            ...studiesState.data.notes[idx],
            type,
            title,
            source,
            body,
            image: studiesState.draftImageDataUrl,
            updatedAt: now,
          };
        }
      } else {
        studiesState.data.notes.push({
          id: `note-${Date.now()}`,
          tabId: studiesState.activeTabId,
          type,
          title,
          source,
          body,
          image: studiesState.draftImageDataUrl,
          updatedAt: now,
        });
      }

      if (saveStudiesData()) {
        const statusEl = document.getElementById("studies-status");
        if (statusEl) statusEl.textContent = "Notat gemt lokalt.";
      }
      closeStudyForm();
      renderStudiesSubtabs();
      renderStudiesNotes();
    });

  document
    .getElementById("studies-export-btn")
    ?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(studiesState.data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "mine-studier-ooow.json";
      a.click();
      URL.revokeObjectURL(url);
    });

  document
    .getElementById("studies-import-input")
    ?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed.tabs) && Array.isArray(parsed.notes)) {
          studiesState.data = parsed;
          if (!studiesState.data.tabs.some((t) => t.id === "thomasevangeliet")) {
            studiesState.data.tabs.unshift({
              id: "thomasevangeliet",
              name: "Thomasevangeliet",
            });
          }
          saveStudiesData();
          selectStudyTabBySlug(studiesState.data.tabs[0].id, { pushUrl: false });
          const statusEl = document.getElementById("studies-status");
          if (statusEl) statusEl.textContent = "Studier importeret.";
        }
      } catch {
        const statusEl = document.getElementById("studies-status");
        if (statusEl) statusEl.textContent = "Ugyldig JSON-fil.";
      }
      e.target.value = "";
    });
}

/* Thomasevangeliet — Interaktiv guldcirkel (1–114) */
const THOMAS_TOTAL = 114;
const THOMAS_LANDMARKS = [1, 57, 68, 91, 114];

function loadThomasThemes() {
  try {
    const raw = localStorage.getItem(THOMAS_CIRCLE_KEY);
    if (!raw) return DEFAULT_THOMAS_THEMES.map((t) => ({ ...t }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_THOMAS_THEMES.map((t) => ({ ...t }));
    }
    const migrated = parsed.map((t) =>
      t.id === "thomas-15-23" &&
      t.title === "Gennem konflikt mod Guds rige (Unificatio)"
        ? { ...t, title: "Gennem konflikt rettes vores blik mod Guds rige" }
        : t
    );
    // Sørg for at nye standardtemaer (f.eks. thomas-2-3) tilføjes uden at overskrive brugerens egne rettelser
    for (const def of DEFAULT_THOMAS_THEMES) {
      if (!migrated.some((t) => t.id === def.id)) {
        migrated.push({ ...def });
      }
    }
    return migrated;
  } catch {
    return DEFAULT_THOMAS_THEMES.map((t) => ({ ...t }));
  }
}

const thomasState = {
  themes: loadThomasThemes(),
  activeThemeId: null,
};

function saveThomasThemes() {
  try {
    localStorage.setItem(THOMAS_CIRCLE_KEY, JSON.stringify(thomasState.themes));
  } catch {
    // Ignorér fejl hvis localStorage er fuldt
  }
}

function toggleThomasCircleVisibility() {
  const sec = document.getElementById("thomas-circle-section");
  if (!sec) return;
  sec.classList.toggle("hidden", studiesState.activeTabId !== "thomasevangeliet");
}

function logionAngle(n) {
  // 114 ved kl. 12 (-90 grader), 1..114 i urets retning
  return -Math.PI / 2 + (n / THOMAS_TOTAL) * Math.PI * 2;
}

function polarPoint(cx, cy, r, angle) {
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}

function formatThemeRange(theme) {
  return theme.from === theme.to
    ? `Logion ${theme.from}`
    : `Logia ${theme.from}–${theme.to}`;
}

function describeArc(cx, cy, r, fromNum, toNum) {
  const startAngle = logionAngle(fromNum);
  const endAngle = logionAngle(toNum);
  const start = polarPoint(cx, cy, r, startAngle);
  const end = polarPoint(cx, cy, r, endAngle);
  const span = (toNum - fromNum + THOMAS_TOTAL) % THOMAS_TOTAL;
  const largeArc = span > THOMAS_TOTAL / 2 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function renderThomasCircle() {
  const svg = document.getElementById("thomas-circle-svg");
  const legend = document.getElementById("thomas-legend-list");
  if (!svg || !legend) return;

  const cx = 300;
  const cy = 300;
  const mainR = 212;
  const arcR = 232;
  const labelR = 262;
  const innerLabelR = 182;

  const sortedThemes = [...thomasState.themes].sort((a, b) => a.from - b.from);

  // Saml alle markerede tal (start og slut på temaer)
  const highlightedNums = new Map();
  for (const theme of sortedThemes) {
    if (!highlightedNums.has(theme.from)) {
      highlightedNums.set(theme.from, theme);
    }
    if (!highlightedNums.has(theme.to)) {
      highlightedNums.set(theme.to, theme);
    }
  }

  // Ticks for alle 114 logia
  let ticksSvg = "";
  for (let n = 1; n <= THOMAS_TOTAL; n++) {
    const a = logionAngle(n);
    const isMajor =
      THOMAS_LANDMARKS.includes(n) || highlightedNums.has(n) || n % 10 === 0;
    const p1 = polarPoint(cx, cy, mainR - (isMajor ? 7 : 3.5), a);
    const p2 = polarPoint(cx, cy, mainR + (isMajor ? 7 : 3.5), a);
    ticksSvg += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${isMajor ? "#B4863A" : "#D6AB69"}" stroke-width="${isMajor ? 1.8 : 1}" opacity="${isMajor ? 0.95 : 0.65}" />`;
  }

  // Pejlemærker inde i cirklen (1, 57, 68, 91, 114)
  let landmarksSvg = "";
  for (const n of THOMAS_LANDMARKS) {
    const a = logionAngle(n);
    const pt = polarPoint(cx, cy, innerLabelR, a);
    landmarksSvg += `<text x="${pt.x.toFixed(1)}" y="${pt.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Inter, sans-serif" font-size="13" font-weight="600" fill="#585855">${n}</text>`;
  }

  // Farvede tema-buer langs cirklen (samt punkt-markering for enkelt-logia)
  let arcsSvg = "";
  for (const theme of sortedThemes) {
    if (theme.from === theme.to) {
      const pt = polarPoint(cx, cy, arcR, logionAngle(theme.from));
      arcsSvg += `
        <circle
          cx="${pt.x.toFixed(2)}"
          cy="${pt.y.toFixed(2)}"
          r="5.5"
          class="thomas-arc"
          fill="${escapeHtml(theme.color)}"
          stroke="${escapeHtml(theme.color)}"
          stroke-width="2"
          data-theme-id="${escapeHtml(theme.id)}"
        >
          <title>${formatThemeRange(theme)}: ${escapeHtml(theme.title)}</title>
        </circle>
      `;
    } else {
      const d = describeArc(cx, cy, arcR, theme.from, theme.to);
      arcsSvg += `
        <path
          d="${d}"
          class="thomas-arc"
          stroke="${escapeHtml(theme.color)}"
          stroke-width="8"
          data-theme-id="${escapeHtml(theme.id)}"
        >
          <title>${formatThemeRange(theme)}: ${escapeHtml(theme.title)}</title>
        </path>
      `;
    }
  }

  // Understregede, klikbare tal udenfor cirklen
  let numbersSvg = "";
  const numEntries = [...highlightedNums.entries()].sort((a, b) => a[0] - b[0]);
  for (let i = 0; i < numEntries.length; i++) {
    const [num, theme] = numEntries[i];
    const prevNum = i > 0 ? numEntries[i - 1][0] : -99;
    // Forskyd radius en anelse hvis to tal står lige op ad hinanden (f.eks. 23 & 24)
    const rOffset = num - prevNum <= 2 ? 18 : 0;
    const a = logionAngle(num);
    const pt = polarPoint(cx, cy, labelR + rOffset, a);
    const underlineWidth = num >= 10 ? 18 : 12;

    numbersSvg += `
      <g class="thomas-num-hit" data-theme-id="${escapeHtml(theme.id)}">
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="15" fill="transparent" />
        <text
          x="${pt.x.toFixed(1)}"
          y="${pt.y.toFixed(1)}"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="Inter, sans-serif"
          font-size="13.5"
          font-weight="600"
          fill="${escapeHtml(theme.color)}"
        >${num}</text>
        <line
          x1="${(pt.x - underlineWidth / 2).toFixed(1)}"
          y1="${(pt.y + 9).toFixed(1)}"
          x2="${(pt.x + underlineWidth / 2).toFixed(1)}"
          y2="${(pt.y + 9).toFixed(1)}"
          stroke="${escapeHtml(theme.color)}"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <title>Logia ${theme.from}–${theme.to}: ${escapeHtml(theme.title)}</title>
      </g>
    `;
  }

  svg.innerHTML = `
    <circle cx="${cx}" cy="${cy}" r="${mainR}" fill="none" stroke="#D6AB69" stroke-width="3.5" />
    <circle cx="${cx}" cy="${cy}" r="${mainR - 11}" fill="none" stroke="#D6AB69" stroke-width="1" opacity="0.4" />
    ${ticksSvg}
    ${landmarksSvg}
    ${arcsSvg}
    ${numbersSvg}
    <g id="thomas-center-label" pointer-events="none">
      <text x="${cx}" y="${cy - 18}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="24" font-weight="600" fill="#D6AB69">Thomasevangeliet</text>
      <text id="thomas-center-sub" x="${cx}" y="${cy + 8}" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" fill="#585855">114 logia · klik på et farvet tema</text>
      <text id="thomas-center-hint" x="${cx}" y="${cy + 28}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="#9B7910"></text>
    </g>
  `;

  // Klik og hover på buer og understregede tal
  const subEl = svg.querySelector("#thomas-center-sub");
  const hintEl = svg.querySelector("#thomas-center-hint");

  svg.querySelectorAll("[data-theme-id]").forEach((el) => {
    const theme = thomasState.themes.find((t) => t.id === el.dataset.themeId);
    if (!theme) return;

    el.addEventListener("click", () => openThomasModal(theme));
    el.addEventListener("mouseenter", () => {
      if (subEl) subEl.textContent = formatThemeRange(theme);
      if (hintEl) {
        const shortTitle =
          theme.title.length > 34
            ? theme.title.slice(0, 33) + "…"
            : theme.title;
        hintEl.textContent = shortTitle;
      }
    });
    el.addEventListener("mouseleave", () => {
      if (subEl) subEl.textContent = "114 logia · klik på et farvet tema";
      if (hintEl) hintEl.textContent = "";
    });
  });

  // Render forklaring / liste ved siden af cirklen
  legend.innerHTML = sortedThemes
    .map(
      (theme) => `
      <li>
        <button type="button" class="thomas-legend-btn" data-legend-theme="${escapeHtml(theme.id)}">
          <span class="thomas-legend-swatch" style="background:${escapeHtml(theme.color)}"></span>
          <span class="thomas-legend-meta">
            <span class="thomas-legend-range">${formatThemeRange(theme)}</span>
            <span class="thomas-legend-title">${escapeHtml(theme.title)}</span>
          </span>
        </button>
      </li>
    `
    )
    .join("");

  legend.querySelectorAll("[data-legend-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = thomasState.themes.find(
        (t) => t.id === btn.dataset.legendTheme
      );
      if (theme) openThomasModal(theme);
    });
  });
}

function openThomasModal(theme, { editMode = false } = {}) {
  const modal = document.getElementById("thomas-modal");
  const rangeEl = document.getElementById("thomas-modal-range");
  const viewWrap = document.getElementById("thomas-modal-view");
  const formWrap = document.getElementById("thomas-modal-form");
  const titleEl = document.getElementById("thomas-modal-title");
  const bodyEl = document.getElementById("thomas-modal-body");

  if (!modal) return;

  thomasState.activeThemeId = theme ? theme.id : null;

  if (rangeEl) {
    rangeEl.textContent = theme
      ? formatThemeRange(theme)
      : "Nyt tema på cirklen";
    rangeEl.style.background = theme ? theme.color : "#C39A19";
  }

  if (viewWrap) viewWrap.classList.toggle("hidden", editMode);
  if (formWrap) formWrap.classList.toggle("hidden", !editMode);

  if (editMode) {
    document.getElementById("thomas-input-from").value = theme ? theme.from : 37;
    document.getElementById("thomas-input-to").value = theme ? theme.to : 45;
    document.getElementById("thomas-input-color").value = theme
      ? theme.color
      : "#6A5ACD";
    document.getElementById("thomas-input-title").value = theme
      ? theme.title
      : "";
    document.getElementById("thomas-input-notes").value = theme
      ? theme.notes
      : "";
  } else if (theme) {
    if (titleEl) titleEl.textContent = theme.title;
    if (bodyEl) bodyEl.textContent = theme.notes;
    renderThemeLogiaCards(theme.id);
  }

  modal.classList.remove("hidden");
}

function renderThemeLogiaCards(themeId) {
  const section = document.getElementById("thomas-logia-section");
  const tabsWrap = document.getElementById("thomas-logia-tabs");
  const stage = document.getElementById("thomas-logia-stage");
  if (!section || !tabsWrap || !stage) return;

  const pack = LOGIA_CARDS[themeId];
  if (!pack || !pack.cards || pack.cards.length === 0) {
    section.classList.add("hidden");
    tabsWrap.innerHTML = "";
    stage.innerHTML = "";
    return;
  }

  section.classList.remove("hidden");
  let activeCardIndex = 0;

  function renderActiveCard() {
    const card = pack.cards[activeCardIndex];
    let activeHotspotId = card.hotspots[0]?.id || null;

    tabsWrap.innerHTML = pack.cards
      .map(
        (c, idx) => `
        <button
          type="button"
          class="lang-pill ${idx === activeCardIndex ? "is-active" : ""}"
          data-logia-card-idx="${idx}"
        >
          Logion ${c.number}
        </button>
      `
      )
      .join("");

    tabsWrap.querySelectorAll("[data-logia-card-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCardIndex = Number(btn.dataset.logiaCardIdx) || 0;
        renderActiveCard();
      });
    });

    function paintStage() {
      const activeHs =
        card.hotspots.find((h) => h.id === activeHotspotId) || card.hotspots[0];

      const pinsHtml = card.hotspots
        .map(
          (h, idx) => `
          <button
            type="button"
            class="logia-hotspot ${h.id === activeHs?.id ? "is-active" : ""}"
            style="left:${h.x}%;top:${h.y}%;"
            data-hs-id="${escapeHtml(h.id)}"
            title="${escapeHtml(h.label)}"
            aria-label="${idx + 1}. ${escapeHtml(h.label)}"
          >
            ${idx + 1}
          </button>
        `
        )
        .join("");

      const hsPillsHtml = card.hotspots
        .map(
          (h, idx) => `
          <button
            type="button"
            class="lang-pill ${h.id === activeHs?.id ? "is-active" : ""}"
            data-hs-id="${escapeHtml(h.id)}"
          >
            ${idx + 1}. ${escapeHtml(h.label)}
          </button>
        `
        )
        .join("");

      const sketchUrl = card.originalSketchUrl || pack.originalSketchUrl;
      const sketchTitle =
        card.originalSketchTitle ||
        pack.originalSketchTitle ||
        "Original notesbogsskitse";

      stage.innerHTML = `
        <h3 class="logia-card-title">${escapeHtml(card.title)}</h3>
        <p class="logia-card-sub">${escapeHtml(card.subtitle)} — klik på tallene i akvarellen for at læse dine noter.</p>

        <div class="logia-canvas">
          <img src="${escapeHtml(withBase(card.image))}" alt="${escapeHtml(card.title)}" class="logia-art-img" />
          ${pinsHtml}
        </div>

        <div class="language-pills" style="margin-bottom:12px;">
          ${hsPillsHtml}
        </div>

        ${
          activeHs
            ? `<div class="logia-hotspot-detail">
                <h4>${escapeHtml(activeHs.title)}</h4>
                <p>${escapeHtml(activeHs.body)}</p>
              </div>`
            : ""
        }

        <ul class="logia-notes-list">
          ${card.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
        </ul>

        ${
          pack.summaryTitle
            ? `<div class="logia-summary-box">
                <h4>${escapeHtml(pack.summaryTitle)}</h4>
                <ul class="logia-notes-list">
                  ${pack.summaryPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }

        ${
          sketchUrl
            ? `<div class="logia-sketch-bar">
                <button type="button" id="logia-open-sketch-btn" class="link-btn">
                  Se original håndtegnet skitse ↗
                </button>
              </div>`
            : ""
        }
      `;

      stage.querySelectorAll("[data-hs-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeHotspotId = btn.dataset.hsId;
          paintStage();
        });
      });

      stage
        .querySelector("#logia-open-sketch-btn")
        ?.addEventListener("click", () => {
          openLightboxWithImage(sketchUrl, sketchTitle);
        });
    }

    paintStage();
  }

  renderActiveCard();
}

function closeThomasModal() {
  document.getElementById("thomas-modal")?.classList.add("hidden");
  thomasState.activeThemeId = null;
}

function initThomasCircle() {
  renderThomasCircle();
  toggleThomasCircleVisibility();

  document
    .getElementById("thomas-add-theme-btn")
    ?.addEventListener("click", () => openThomasModal(null, { editMode: true }));

  document
    .getElementById("thomas-modal-close")
    ?.addEventListener("click", closeThomasModal);

  document.getElementById("thomas-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "thomas-modal") closeThomasModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeThomasModal();
  });

  document
    .getElementById("thomas-modal-edit-btn")
    ?.addEventListener("click", () => {
      const theme = thomasState.themes.find(
        (t) => t.id === thomasState.activeThemeId
      );
      if (theme) openThomasModal(theme, { editMode: true });
    });

  document
    .getElementById("thomas-form-cancel-btn")
    ?.addEventListener("click", () => {
      const theme = thomasState.themes.find(
        (t) => t.id === thomasState.activeThemeId
      );
      if (theme) {
        openThomasModal(theme, { editMode: false });
      } else {
        closeThomasModal();
      }
    });

  document
    .getElementById("thomas-modal-delete-btn")
    ?.addEventListener("click", () => {
      if (!thomasState.activeThemeId) return;
      if (!window.confirm("Vil du slette dette tema fra cirklen?")) return;
      thomasState.themes = thomasState.themes.filter(
        (t) => t.id !== thomasState.activeThemeId
      );
      saveThomasThemes();
      renderThomasCircle();
      closeThomasModal();
    });

  document
    .getElementById("thomas-modal-form")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      const from = Math.max(
        1,
        Math.min(114, Number(document.getElementById("thomas-input-from").value))
      );
      const to = Math.max(
        1,
        Math.min(114, Number(document.getElementById("thomas-input-to").value))
      );
      const color =
        document.getElementById("thomas-input-color").value || "#C39A19";
      const title = document.getElementById("thomas-input-title").value.trim();
      const notes = document.getElementById("thomas-input-notes").value.trim();
      if (!title) return;

      let savedTheme;
      if (thomasState.activeThemeId) {
        const idx = thomasState.themes.findIndex(
          (t) => t.id === thomasState.activeThemeId
        );
        if (idx >= 0) {
          savedTheme = {
            ...thomasState.themes[idx],
            from,
            to,
            color,
            title,
            notes,
          };
          thomasState.themes[idx] = savedTheme;
        }
      } else {
        savedTheme = {
          id: `thomas-${Date.now()}`,
          from,
          to,
          color,
          title,
          notes,
        };
        thomasState.themes.push(savedTheme);
      }

      saveThomasThemes();
      renderThomasCircle();
      openThomasModal(savedTheme, { editMode: false });
    });
}

/* Bibliografi (139 værker i 7 tematiske kategorier + tekst- og diagramsider som i @thomas) */
const BIBLIO_BY_SLUG = Object.fromEntries(BIBLIOGRAPHY.map((b) => [b.slug, b]));
const BIBLIO_CAT_BY_ID = Object.fromEntries(
  BIBLIO_CATEGORIES.map((c) => [c.id, c])
);

function loadBiblioNotes() {
  try {
    const raw = localStorage.getItem(BIBLIO_NOTES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const biblioState = {
  selectedCategory: "all",
  search: "",
  onlyWithNotes: false,
  onlyRead: false,
  activeSlug: null,
  draftImage: "",
  notesMap: loadBiblioNotes(),
};

function saveBiblioNotes() {
  try {
    localStorage.setItem(BIBLIO_NOTES_KEY, JSON.stringify(biblioState.notesMap));
    return true;
  } catch {
    return false;
  }
}

function hasBiblioContent(slug) {
  const entry = biblioState.notesMap[slug];
  const hasCard = Boolean(BIBLIO_CARDS[slug]?.cards?.length);
  return Boolean(
    hasCard ||
      (entry &&
        ((entry.notes && entry.notes.trim()) ||
          (entry.quotes && entry.quotes.trim()) ||
          entry.image))
  );
}

function isBiblioRead(slug) {
  return Boolean(biblioState.notesMap[slug]?.read);
}

function renderBiblioCategoryPills() {
  const wrap = document.getElementById("biblio-category-pills");
  if (!wrap) return;

  const items = [
    { key: "all", label: "Alle kategorier", count: BIBLIOGRAPHY.length },
    ...BIBLIO_CATEGORIES.map((cat) => ({
      key: cat.id,
      label: `${cat.number}. ${cat.name}`,
      count: BIBLIOGRAPHY.filter((b) => b.categoryId === cat.id).length,
    })),
  ];

  wrap.innerHTML = items
    .map(
      (item) => `
      <button
        type="button"
        role="tab"
        aria-selected="${biblioState.selectedCategory === item.key}"
        class="lang-pill ${biblioState.selectedCategory === item.key ? "is-active" : ""}"
        data-biblio-cat="${escapeHtml(item.key)}"
      >
        <span>${escapeHtml(item.label)}</span>
        <span class="lang-pill-count">(${item.count})</span>
      </button>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-biblio-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      biblioState.selectedCategory = btn.dataset.biblioCat;
      renderBiblioCategoryPills();
      renderBibliography();
    });
  });
}

function renderBibliography() {
  const container = document.getElementById("biblio-container");
  const summaryEl = document.getElementById("biblio-results-summary");
  const resetBtn = document.getElementById("biblio-reset-filters");
  const totalEl = document.getElementById("biblio-total-count");
  const notesCountEl = document.getElementById("biblio-notes-count");
  const readCountEl = document.getElementById("biblio-read-count");

  if (totalEl) totalEl.textContent = String(BIBLIOGRAPHY.length);
  if (notesCountEl) {
    notesCountEl.textContent = String(
      BIBLIOGRAPHY.filter((b) => hasBiblioContent(b.slug)).length
    );
  }
  if (readCountEl) {
    readCountEl.textContent = String(
      BIBLIOGRAPHY.filter((b) => isBiblioRead(b.slug)).length
    );
  }

  const q = biblioState.search.trim().toLowerCase();
  const filtered = BIBLIOGRAPHY.filter((book) => {
    if (
      biblioState.selectedCategory !== "all" &&
      book.categoryId !== biblioState.selectedCategory
    ) {
      return false;
    }
    if (biblioState.onlyWithNotes && !hasBiblioContent(book.slug)) {
      return false;
    }
    if (biblioState.onlyRead && !isBiblioRead(book.slug)) {
      return false;
    }
    if (q) {
      const entry = biblioState.notesMap[book.slug];
      const hay = [
        book.author,
        book.title,
        book.year,
        book.citation,
        entry?.notes || "",
        entry?.quotes || "",
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const hasFilters =
    biblioState.selectedCategory !== "all" ||
    biblioState.onlyWithNotes ||
    biblioState.onlyRead ||
    q.length > 0;

  if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilters);
  if (summaryEl) {
    summaryEl.textContent = `Viser ${filtered.length} ${filtered.length === 1 ? "værk" : "værker"}`;
  }

  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Ingen værker fundet</h3>
        <p>Prøv et andet søgeord eller nulstil dine filtre.</p>
      </div>
    `;
    return;
  }

  const sections = [];
  for (const cat of BIBLIO_CATEGORIES) {
    const group = filtered.filter((b) => b.categoryId === cat.id);
    if (group.length === 0) continue;

    sections.push(`
      <section class="language-group">
        <div class="language-group-header">
          <div>
            <h2 class="language-group-title">${cat.number}. ${escapeHtml(cat.name)}</h2>
            <p class="language-group-sub">${escapeHtml(cat.description)}</p>
          </div>
          <span class="language-group-badge">${group.length} ${group.length === 1 ? "værk" : "værker"}</span>
        </div>
        <ul class="chant-list">
          ${group
            .map((book) => {
              const hasNotes = hasBiblioContent(book.slug);
              const isRead = isBiblioRead(book.slug);
              const hasDiagram = Boolean(
                BIBLIO_CARDS[book.slug]?.cards?.length ||
                  biblioState.notesMap[book.slug]?.image
              );
              return `
                <li class="chant-item">
                  <a
                    href="${escapeHtml(withBase(`/bibliografi/${book.slug}`))}"
                    data-open-book="${escapeHtml(book.slug)}"
                    class="chant-link"
                  >
                    <div class="chant-title-row">
                      <span class="chant-title">${escapeHtml(book.title)}</span>
                      <span class="chant-external" aria-hidden="true">→</span>
                    </div>
                    <span class="biblio-author">${escapeHtml(book.author)}</span>
                    <div class="chant-meta-row">
                      ${book.year ? `<span class="badge badge-platform">${escapeHtml(book.year)}</span>` : ""}
                      ${hasNotes ? `<span class="badge badge-lyrics">Noter</span>` : ""}
                      ${hasDiagram ? `<span class="badge badge-lang">Diagram</span>` : ""}
                      ${isRead ? `<span class="badge badge-read">✓ Læst</span>` : ""}
                    </div>
                  </a>
                </li>
              `;
            })
            .join("")}
        </ul>
      </section>
    `);
  }

  container.innerHTML = sections.join("");

  container.querySelectorAll("[data-open-book]").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      openBiblioDetail(link.dataset.openBook);
    });
  });
}

function renderInteractivePackInto({ section, tabsWrap, stage, pack }) {
  if (!section || !tabsWrap || !stage) return;
  if (!pack || !pack.cards || pack.cards.length === 0) {
    section.classList.add("hidden");
    tabsWrap.innerHTML = "";
    stage.innerHTML = "";
    return;
  }

  section.classList.remove("hidden");
  let activeCardIndex = 0;

  function renderActiveCard() {
    const card = pack.cards[activeCardIndex];
    let activeHotspotId = card.hotspots[0]?.id || null;

    tabsWrap.innerHTML = pack.cards
      .map(
        (c, idx) => `
        <button
          type="button"
          class="lang-pill ${idx === activeCardIndex ? "is-active" : ""}"
          data-pack-card-idx="${idx}"
        >
          ${escapeHtml(c.tabLabel || c.title)}
        </button>
      `
      )
      .join("");

    tabsWrap.querySelectorAll("[data-pack-card-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCardIndex = Number(btn.dataset.packCardIdx) || 0;
        renderActiveCard();
      });
    });

    function paintStage() {
      const activeHs =
        card.hotspots.find((h) => h.id === activeHotspotId) || card.hotspots[0];

      const pinsHtml = card.hotspots
        .map(
          (h, idx) => `
          <button
            type="button"
            class="logia-hotspot ${h.id === activeHs?.id ? "is-active" : ""}"
            style="left:${h.x}%;top:${h.y}%;"
            data-hs-id="${escapeHtml(h.id)}"
            title="${escapeHtml(h.label)}"
            aria-label="${idx + 1}. ${escapeHtml(h.label)}"
          >
            ${idx + 1}
          </button>
        `
        )
        .join("");

      const hsPillsHtml = card.hotspots
        .map(
          (h, idx) => `
          <button
            type="button"
            class="lang-pill ${h.id === activeHs?.id ? "is-active" : ""}"
            data-hs-id="${escapeHtml(h.id)}"
          >
            ${idx + 1}. ${escapeHtml(h.label)}
          </button>
        `
        )
        .join("");

      const sketchUrl = card.originalSketchUrl || pack.originalSketchUrl;
      const sketchTitle =
        card.originalSketchTitle ||
        pack.originalSketchTitle ||
        "Original notesbogsskitse";

      stage.innerHTML = `
        <h3 class="logia-card-title">${escapeHtml(card.title)}</h3>
        ${card.subtitle ? `<p class="logia-card-sub">${escapeHtml(card.subtitle)} — klik på tallene i diagrammet for at læse noter.</p>` : ""}

        <div class="logia-canvas">
          <img src="${escapeHtml(withBase(card.image))}" alt="${escapeHtml(card.title)}" class="logia-art-img" />
          ${pinsHtml}
        </div>

        <div class="language-pills" style="margin-bottom:12px;">
          ${hsPillsHtml}
        </div>

        ${
          activeHs
            ? `<div class="logia-hotspot-detail">
                <h4>${escapeHtml(activeHs.title)}</h4>
                <p>${escapeHtml(activeHs.body)}</p>
              </div>`
            : ""
        }

        ${
          card.notes?.length
            ? `<ul class="logia-notes-list">
                ${card.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
              </ul>`
            : ""
        }

        ${
          pack.summaryTitle
            ? `<div class="logia-summary-box">
                <h4>${escapeHtml(pack.summaryTitle)}</h4>
                <ul class="logia-notes-list">
                  ${pack.summaryPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }

        ${
          sketchUrl
            ? `<div class="logia-sketch-bar">
                <button type="button" class="link-btn" data-open-pack-sketch="1">
                  Se original håndtegnet skitse ↗
                </button>
              </div>`
            : ""
        }
      `;

      stage.querySelectorAll("[data-hs-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeHotspotId = btn.dataset.hsId;
          paintStage();
        });
      });

      stage
        .querySelector("[data-open-pack-sketch]")
        ?.addEventListener("click", () => {
          openLightboxWithImage(sketchUrl, sketchTitle);
        });
    }

    paintStage();
  }

  renderActiveCard();
}

function openBiblioDetail(slug, { pushUrl = true } = {}) {
  const book = BIBLIO_BY_SLUG[slug];
  if (!book) {
    setView("bibliography");
    return;
  }

  appState.view = "biblio-detail";
  biblioState.activeSlug = slug;

  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("is-active", el.id === "view-biblio-detail");
  });

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === "bibliography");
  });

  if (pushUrl) {
    const targetPath = withBase(`/bibliografi/${slug}`);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view: "biblio-detail", slug }, "", targetPath);
    }
  }

  renderBiblioDetail(book);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderBiblioDetail(book, { showEditor = false, statusMsg = "" } = {}) {
  const cat = BIBLIO_CAT_BY_ID[book.categoryId];
  const entry = biblioState.notesMap[book.slug] || {};

  const catEl = document.getElementById("biblio-detail-category");
  const titleEl = document.getElementById("biblio-detail-title");
  const authorEl = document.getElementById("biblio-detail-author");
  const citationEl = document.getElementById("biblio-detail-citation");
  const readBtn = document.getElementById("biblio-read-toggle-btn");
  const displayWrap = document.getElementById("biblio-notes-display");
  const editorForm = document.getElementById("biblio-notes-editor");
  const notesBox = document.getElementById("biblio-notes-box");
  const notesText = document.getElementById("biblio-notes-text");
  const quotesBox = document.getElementById("biblio-quotes-box");
  const quotesText = document.getElementById("biblio-quotes-text");
  const imgWrap = document.getElementById("biblio-custom-diagram-wrap");
  const imgEl = document.getElementById("biblio-custom-diagram-img");
  const emptyEl = document.getElementById("biblio-empty-notes");
  const statusEl = document.getElementById("biblio-save-status");

  if (catEl) catEl.textContent = cat ? `${cat.number}. ${cat.name}` : "Bibliografi";
  if (titleEl) titleEl.textContent = book.title;
  if (authorEl) {
    authorEl.textContent = book.year
      ? `${book.author} (${book.year})`
      : book.author;
  }
  if (citationEl) citationEl.textContent = book.citation;

  const isRead = Boolean(entry.read);
  if (readBtn) {
    readBtn.textContent = isRead ? "✓ Læst" : "✓ Markér som læst";
    readBtn.classList.toggle("is-active", isRead);
    readBtn.setAttribute("aria-pressed", String(isRead));
  }

  // Render @thomas-lignende interaktive akvarel-diagrammer hvis tilknyttet
  renderInteractivePackInto({
    section: document.getElementById("biblio-cards-section"),
    tabsWrap: document.getElementById("biblio-cards-tabs"),
    stage: document.getElementById("biblio-cards-stage"),
    pack: BIBLIO_CARDS[book.slug],
  });

  if (displayWrap) displayWrap.classList.toggle("hidden", showEditor);
  if (editorForm) editorForm.classList.toggle("hidden", !showEditor);

  if (showEditor) {
    biblioState.draftImage = entry.image || "";
    const notesInput = document.getElementById("biblio-editor-notes");
    const quotesInput = document.getElementById("biblio-editor-quotes");
    const fileInput = document.getElementById("biblio-editor-image");
    if (notesInput) notesInput.value = entry.notes || "";
    if (quotesInput) quotesInput.value = entry.quotes || "";
    if (fileInput) fileInput.value = "";
    updateBiblioEditorPreview();
  } else {
    const hasNotes = Boolean(entry.notes && entry.notes.trim());
    const hasQuotes = Boolean(entry.quotes && entry.quotes.trim());
    const hasImg = Boolean(entry.image);
    const hasPack = Boolean(BIBLIO_CARDS[book.slug]?.cards?.length);

    if (notesBox) notesBox.classList.toggle("hidden", !hasNotes);
    if (notesText) notesText.textContent = entry.notes || "";
    if (quotesBox) quotesBox.classList.toggle("hidden", !hasQuotes);
    if (quotesText) quotesText.textContent = entry.quotes || "";
    if (imgWrap) imgWrap.classList.toggle("hidden", !hasImg);
    if (imgEl && hasImg) {
      imgEl.src = entry.image;
      imgEl.alt = `Diagram til ${book.title}`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle("hidden", hasNotes || hasQuotes || hasImg || hasPack);
    }
  }

  if (statusEl) statusEl.textContent = statusMsg;
}

function updateBiblioEditorPreview() {
  const wrap = document.getElementById("biblio-editor-preview-wrap");
  const img = document.getElementById("biblio-editor-preview");
  if (!wrap || !img) return;
  if (biblioState.draftImage) {
    img.src = biblioState.draftImage;
    wrap.classList.remove("hidden");
  } else {
    img.src = "";
    wrap.classList.add("hidden");
  }
}

function initBibliography() {
  renderBiblioCategoryPills();
  renderBibliography();

  document
    .getElementById("biblio-search-input")
    ?.addEventListener("input", (e) => {
      biblioState.search = e.target.value;
      renderBibliography();
    });

  document
    .getElementById("biblio-filter-notes")
    ?.addEventListener("click", (e) => {
      biblioState.onlyWithNotes = !biblioState.onlyWithNotes;
      e.currentTarget.classList.toggle("is-active", biblioState.onlyWithNotes);
      e.currentTarget.setAttribute(
        "aria-pressed",
        String(biblioState.onlyWithNotes)
      );
      renderBibliography();
    });

  document
    .getElementById("biblio-filter-read")
    ?.addEventListener("click", (e) => {
      biblioState.onlyRead = !biblioState.onlyRead;
      e.currentTarget.classList.toggle("is-active", biblioState.onlyRead);
      e.currentTarget.setAttribute("aria-pressed", String(biblioState.onlyRead));
      renderBibliography();
    });

  document
    .getElementById("biblio-reset-filters")
    ?.addEventListener("click", () => {
      biblioState.selectedCategory = "all";
      biblioState.search = "";
      biblioState.onlyWithNotes = false;
      biblioState.onlyRead = false;
      const searchEl = document.getElementById("biblio-search-input");
      if (searchEl) searchEl.value = "";
      document
        .getElementById("biblio-filter-notes")
        ?.classList.remove("is-active");
      document
        .getElementById("biblio-filter-read")
        ?.classList.remove("is-active");
      renderBiblioCategoryPills();
      renderBibliography();
    });

  document.getElementById("biblio-back-btn")?.addEventListener("click", () => {
    setView("bibliography");
  });

  document
    .getElementById("biblio-read-toggle-btn")
    ?.addEventListener("click", () => {
      const book = BIBLIO_BY_SLUG[biblioState.activeSlug];
      if (!book) return;
      const cur = biblioState.notesMap[book.slug] || {};
      biblioState.notesMap[book.slug] = {
        ...cur,
        read: !cur.read,
        updatedAt: new Date().toISOString(),
      };
      saveBiblioNotes();
      renderBibliography();
      renderBiblioDetail(book);
    });

  document.getElementById("biblio-edit-btn")?.addEventListener("click", () => {
    const book = BIBLIO_BY_SLUG[biblioState.activeSlug];
    if (book) renderBiblioDetail(book, { showEditor: true });
  });

  document
    .getElementById("biblio-editor-cancel")
    ?.addEventListener("click", () => {
      const book = BIBLIO_BY_SLUG[biblioState.activeSlug];
      if (book) renderBiblioDetail(book, { showEditor: false });
    });

  document
    .getElementById("biblio-editor-image")
    ?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        biblioState.draftImage = await compressImageFile(file);
        updateBiblioEditorPreview();
      } catch {
        // Ignorér ugyldig billedfil
      }
    });

  document
    .getElementById("biblio-editor-remove-img")
    ?.addEventListener("click", () => {
      biblioState.draftImage = "";
      const fileEl = document.getElementById("biblio-editor-image");
      if (fileEl) fileEl.value = "";
      updateBiblioEditorPreview();
    });

  document
    .getElementById("biblio-custom-diagram-img")
    ?.addEventListener("click", () => {
      const book = BIBLIO_BY_SLUG[biblioState.activeSlug];
      const entry = book ? biblioState.notesMap[book.slug] : null;
      if (book && entry?.image) {
        openLightboxWithImage(entry.image, book.title);
      }
    });

  document
    .getElementById("biblio-notes-editor")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      const book = BIBLIO_BY_SLUG[biblioState.activeSlug];
      if (!book) return;
      const notes = (
        document.getElementById("biblio-editor-notes")?.value || ""
      ).trim();
      const quotes = (
        document.getElementById("biblio-editor-quotes")?.value || ""
      ).trim();
      const cur = biblioState.notesMap[book.slug] || {};

      biblioState.notesMap[book.slug] = {
        ...cur,
        notes,
        quotes,
        image: biblioState.draftImage,
        updatedAt: new Date().toISOString(),
      };
      saveBiblioNotes();
      renderBibliography();
      renderBiblioDetail(book, {
        showEditor: false,
        statusMsg: "Bognoter gemt lokalt.",
      });
    });

  document
    .getElementById("biblio-export-btn")
    ?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(biblioState.notesMap, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "bibliografi-noter-ooow.json";
      a.click();
      URL.revokeObjectURL(url);
    });

  document
    .getElementById("biblio-import-input")
    ?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (parsed && typeof parsed === "object") {
          biblioState.notesMap = { ...biblioState.notesMap, ...parsed };
          saveBiblioNotes();
          renderBibliography();
          const st = document.getElementById("biblio-global-status");
          if (st) st.textContent = "Bognoter importeret.";
        }
      } catch {
        const st = document.getElementById("biblio-global-status");
        if (st) st.textContent = "Ugyldig JSON-fil.";
      }
      e.target.value = "";
    });
}

/* Init */
function init() {
  songsViewCtrl = createTrackView({
    prefix: "songs",
    items: SONGS_DATA,
    singular: "sang",
    plural: "sange",
  });

  chantsViewCtrl = createTrackView({
    prefix: "chants",
    items: CHANTS_DATA,
    singular: "vekselsang",
    plural: "vekselsange",
  });

  renderHome(songsViewCtrl);
  initIconsDropdown();
  initPlayerEvents();
  initDetailEvents();
  initStudies();
  initThomasCircle();
  initBibliography();

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.nav));
  });

  document
    .getElementById("btn-explore-songs")
    ?.addEventListener("click", () => setView("songs"));

  document
    .getElementById("btn-explore-chants")
    ?.addEventListener("click", () => setView("chants"));

  window.addEventListener("popstate", () => {
    navigateFromLocation();
  });

  restoreRedirectedPath();
  navigateFromLocation();

  // Registrér Service Worker for PWA-understøttelse
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

init();
