/**
 * ═══════════════════════════════════════════════════════
 * BgEraser AI — script.js
 * AI Background Remover using remove.bg API
 * ═══════════════════════════════════════════════════════
 *
 * SETUP:
 *   1. Get a free API key at https://www.remove.bg/api
 *   2. Replace "PASTE_YOUR_REMOVE_BG_API_KEY_HERE" below
 *   3. Open index.html in your browser — done!
 *
 * ═══════════════════════════════════════════════════════
 */

/* ─────────────────────────────────────────
   API CONFIGURATION
   Replace with your remove.bg API key.
───────────────────────────────────────── */
const API_KEY = "PASTE_YOUR_REMOVE_BG_API_KEY_HERE";

/* ─────────────────────────────────────────
   APP CONSTANTS
───────────────────────────────────────── */
const MAX_FILE_SIZE_MB  = 12;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ACCEPTED_TYPES    = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const REMOVE_BG_API_URL = "https://api.remove.bg/v1.0/removebg";

/* ─────────────────────────────────────────
   APP STATE
───────────────────────────────────────── */
const state = {
  originalFile:    null,   // File object of the uploaded image
  originalDataURL: null,   // data URL of original (for "before" side)
  resultBlob:      null,   // Blob returned by remove.bg
  resultURL:       null,   // object URL of the result blob
  sliderPos:       50,     // Current slider position (%)
  isDraggingSlider: false,
  currentTheme:    "dark",
};

/* ─────────────────────────────────────────
   DOM ELEMENT REFERENCES
───────────────────────────────────────── */

// States
const uploadState  = document.getElementById("uploadState");
const previewState = document.getElementById("previewState");
const loadingState = document.getElementById("loadingState");
const resultState  = document.getElementById("resultState");

// Upload
const dropZone       = document.getElementById("dropZone");
const fileInput      = document.getElementById("fileInput");
const uploadBtn      = document.getElementById("uploadBtn");
const errorMessage   = document.getElementById("errorMessage");
const errorText      = document.getElementById("errorText");
const errorClose     = document.getElementById("errorClose");

// Preview
const previewImg   = document.getElementById("previewImg");
const previewInfo  = document.getElementById("previewInfo");
const removeBtn    = document.getElementById("removeBtn");
const resetBtn1    = document.getElementById("resetBtn1");
const progressWrapper = document.getElementById("progressWrapper");
const progressFill    = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");

// Loading steps
const loadingSubtitle = document.getElementById("loadingSubtitle");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const step4 = document.getElementById("step4");

// Result / Comparison
const resultImg      = document.getElementById("resultImg");
const beforeImg      = document.getElementById("beforeImg");
const sliderWrapper  = document.getElementById("sliderWrapper");
const beforePanel    = document.getElementById("beforePanel");
const sliderHandle   = document.getElementById("sliderHandle");
const downloadBtn    = document.getElementById("downloadBtn");
const downloadHdBtn  = document.getElementById("downloadHdBtn");
const resetBtn2      = document.getElementById("resetBtn2");

// Misc
const themeToggle  = document.getElementById("themeToggle");
const themeIcon    = document.getElementById("themeIcon");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu   = document.getElementById("mobileMenu");
const backToTop    = document.getElementById("backToTop");
const footerYear   = document.getElementById("footerYear");
const toastContainer = document.getElementById("toastContainer");

/* ═══════════════════════════════════════════
   INITIALISATION
═══════════════════════════════════════════ */
function init() {
  // Set current year in footer
  footerYear.textContent = new Date().getFullYear();

  // Load saved theme preference
  const savedTheme = localStorage.getItem("bgeraser-theme") || "dark";
  applyTheme(savedTheme);

  // Bind all event listeners
  bindEventListeners();

  // Set up Intersection Observer for scroll animations
  setupScrollAnimations();

  // Keyboard accessibility for drop zone
  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
