/**
 * Arivex Studio — Public User-Only Multi-View Controller (ES Module)
 * - Direct Firebase v10.12.0 Cloud Firestore real-time "projects" sync
 * - Zero WhatsApp: Phone (tel:) + Instagram ONLY
 * - Web3Forms direct email notifications (zero-backend FormData API)
 * - Full English / Tamil (தமிழ்) switcher
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  setDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyApwf-XNptAuVoZvdqSFOL9-QWDNbw_f5I",
  authDomain: "arivex-studio.firebaseapp.com",
  projectId: "arivex-studio",
  storageBucket: "arivex-studio.firebasestorage.app",
  messagingSenderId: "859916200360",
  appId: "1:859916200360:web:12031eea2ee4635ded959d",
  measurementId: "G-DZQNKVHXRH"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const projectsCol = collection(db, "projects");
const contactDocRef = doc(db, "settings", "contact");

function toTimestampMs(val) {
  if (!val) return 0;
  if (typeof val === "number") return val;
  if (typeof val.toMillis === "function") return val.toMillis();
  if (typeof val.seconds === "number") return val.seconds * 1000;
  return 0;
}

function mapCloudProject(docSnap) {
  const data = docSnap.data() || {};
  const link = data.link || data.liveUrl || "";
  const image = data.image || data.mediaData || "";
  const createdAt = toTimestampMs(data.createdAt);
  const mediaType =
    data.mediaType && data.mediaType !== "none"
      ? data.mediaType
      : image
        ? image.startsWith("data:video/")
          ? "video"
          : "image"
        : "none";

  return {
    id: docSnap.id,
    title: data.title || "Untitled Project",
    category: data.category || "Web & App Development",
    tag: data.tag || data.category || "Web & App Development",
    client: data.client || "Arivex Studio",
    year: data.year || String(new Date().getFullYear()),
    description: data.description || "",
    overview: data.overview || data.description || "",
    link,
    liveUrl: link,
    image,
    mediaData: image,
    mediaType,
    createdAt,
    isUserProject: true
  };
}

window.ArivexUserCloud = {
  db,
  addProject: (data) => addDoc(projectsCol, { ...data, createdAt: Date.now() }),
  deleteProject: (id) => deleteDoc(doc(db, "projects", id)),
  saveContact: (data) =>
    setDoc(
      contactDocRef,
      {
        phone1: data.phone1 || "",
        phone2: data.phone2 || "",
        phone3: data.phone3 || "",
        instagram: data.instagram || "",
        updatedAt: Date.now()
      },
      { merge: true }
    )
};

const ICONS = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  message: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
  "arrow-right": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  "arrow-up-right": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M19 17v4"/></svg>`,
  film: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
  aperture: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="14.31" y1="8" x2="20.05" y2="17.94"/><line x1="9.69" y1="8" x2="21.17" y2="8"/><line x1="7.38" y1="12" x2="13.12" y2="2.06"/><line x1="9.69" y1="16" x2="3.95" y2="6.06"/><line x1="14.31" y1="16" x2="2.83" y2="16"/><line x1="16.62" y1="12" x2="10.88" y2="21.94"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M12 10v6"/><path d="m9 13 3-3 3 3"/></svg>`,
  "more-vertical": `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  "chevron-down": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  "eye-off": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>`,
  layout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
  presentation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  pen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>`,
  "code-globe": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14 14 0 0 1 0 19"/><path d="M12 2.5a14 14 0 0 0 0 19"/><path d="m9.5 9.5-2.3 2.5 2.3 2.5"/><path d="m14.5 9.5 2.3 2.5-2.3 2.5"/></svg>`,
  "mobile-layers": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><line x1="10.5" y1="18" x2="13.5" y2="18"/><polygon points="12 6.8 15.5 8.8 12 10.8 8.5 8.8 12 6.8"/><polyline points="8.5 11.7 12 13.7 15.5 11.7"/></svg>`,
  "ai-reel": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="15" height="14" rx="2.2"/><line x1="6.5" y1="5" x2="6.5" y2="19"/><line x1="2.5" y1="9.5" x2="6.5" y2="9.5"/><line x1="2.5" y1="14.5" x2="6.5" y2="14.5"/><path d="m19.5 3 .8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.4Z"/><polygon points="10.2 9.4 14.5 12 10.2 14.6 10.2 9.4"/></svg>`,
  clapperboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z"/><path d="M4 11 3 6.5A2 2 0 0 1 4.5 4.2l13.7-2.6a2 2 0 0 1 2.3 1.6L21 6.5 4 11Z"/><line x1="8" y1="3.5" x2="9.8" y2="9.8"/><line x1="13.5" y1="2.5" x2="15.3" y2="8.6"/><line x1="9" y1="15.5" x2="15" y2="15.5"/></svg>`
};

const THEME_STORAGE_KEY = "arivex_theme";

const VIEW_ORDER = ["home", "services", "portfolio", "team", "contact", "settings"];
const VIEW_STORAGE_KEY = "arivex_active_view";
const CONTACT_STORAGE_KEY = "arivex_contact_info";
const LANG_STORAGE_KEY = "arivex_lang";
const INQUIRIES_STORAGE_KEY = "arivex_inquiries";
const sessionMediaCache = {};

let activeView = "home";
let viewLeaveTimer = null;
let currentLang = "en";

/* ============================================================
   FULL ENGLISH / TAMIL (தமிழ்) TRANSLATION DICTIONARY
   ============================================================ */
const I18N = {
  en: {
    navHome: "Home",
    navServices: "Services",
    navPortfolio: "Portfolio",
    navTeam: "Founders",
    navContact: "Contact",
    settingsTitle: "Settings",
    languageLabel: "Language",
    themeLabel: "Theme",
    darkMode: "Dark",
    lightMode: "Light",
    aboutTitle: "About Arivex Studio",
    visionLabel: "Vision",
    visionText: "To empower businesses, creators, and students with next-generation websites, apps, and AI-powered visual storytelling",
    missionLabel: "Mission",
    missionText: "Delivering innovative, high-converting digital products, software solutions, and creative media under one roof",
    qrTitle: "Website QR Code",
    downloadQr: "Download QR",
    exploreServices: "Explore Services",
    servicesHeading: 'Our <span class="gold-gradient-text">Services</span>',
    portfolioHeading: 'Selected <span class="gold-gradient-text">Work</span>',
    teamHeading: '<span class="gold-gradient-text">Founders</span>',
    founderBadge: "Founder",
    contactHeading: 'Let’s Create <span class="gold-gradient-text">Together</span>',
    settingsHeading: '<span class="gold-gradient-text">Settings</span>',
    exploreCategory: "Explore Service",
    addProject: "Add Project",
    addProjectTitle: "Add New Project",
    projTitleLabel: "Project Title",
    projCategoryLabel: "Category",
    projDescLabel: "Description",
    projUrlLabel: "Website URL / Video Link (Optional)",
    projFileLabel: "Upload Image or Video Preview (Optional)",
    chooseFile: "Choose an image or video file...",
    saveProjectBtn: "Save Project",
    viewDetails: "View Details",
    openLink: "Open Link",
    inquireNow: "Inquire Now",
    noProjectsAll: "No projects yet",
    noProjectsIn: "No projects in",
    catAll: "All",
    catWeb: "Websites & Apps",
    catAi: "AI Videos",
    catEdit: "Video Editing",
    catPhoto: "Photo Editing",
    svcWebTitle: "Web & App Development",
    svcAiTitle: "AI Video Generation",
    svcEditTitle: "Video Editing",
    svcPhotoTitle: "Photo Editing",
    services: {
      "web-app": {
        title: "Web & App Development",
        desc: "Bespoke websites, dashboards, and mobile apps engineered for speed, clarity, and lasting performance.",
        highlights: [
          "Custom Web Applications",
          "Mobile App iOS & Android",
          "UI/UX Design",
          "API & Cloud Setup"
        ]
      },
      "ai-video": {
        title: "AI Video Generation",
        desc: "Cinematic AI-directed ad films and visual storytelling crafted to captivate audiences across every screen.",
        highlights: [
          "AI Ad Videos",
          "Cinematic AI Storytelling",
          "Custom AI Avatars",
          "Brand Promo Visuals"
        ]
      },
      "video-editing": {
        title: "Creative Video Editing",
        desc: "High-retention cuts, dynamic motion graphics, and filmic color grading tailored for creators and brands.",
        highlights: [
          "Instagram Reels & Shorts",
          "YouTube Long-Form",
          "Motion Graphics & VFX",
          "Color Grading & Sound"
        ]
      },
      "photo-editing": {
        title: "Photo Editing & Retouching",
        desc: "Studio-grade editorial retouching, product enhancement, and balanced color finishing for crisp visuals.",
        highlights: [
          "High-End Portrait Retouching",
          "Product Photo Enhancement",
          "Background & Object Removal",
          "Color Correction"
        ]
      },
      "thumbnail-design": {
        title: "Thumbnail Design",
        desc: "Scroll-stopping YouTube and social thumbnails designed with bold typography and proven click appeal.",
        highlights: [
          "High-CTR YouTube Thumbnails",
          "Custom Typography & Glow",
          "Gaming & Tech Thumbnails",
          "A/B Test Variants"
        ]
      },
      "landing-pages": {
        title: "Landing Pages",
        desc: "Fast-loading campaign and sales pages engineered with clear hierarchy to turn visitors into leads.",
        highlights: [
          "High-Converting Sales Pages",
          "Fast Responsive Layouts",
          "Lead Capture Integration",
          "SEO & Speed Optimized"
        ]
      },
      "website-redesign": {
        title: "Website Redesign",
        desc: "Transforming dated websites into modern, mobile-responsive digital experiences built for today's buyers.",
        highlights: [
          "Modern UI/UX Overhaul",
          "Mobile Responsiveness Fix",
          "Dark/Light Theme Upgrade",
          "Performance Boost"
        ]
      },
      "pitch-decks": {
        title: "PPT & Pitch Decks",
        desc: "Investor-ready startup decks and corporate presentations with sharp narrative structure and custom visuals.",
        highlights: [
          "Startup Investor Pitch Decks",
          "Corporate Presentations",
          "Custom Infographics & Charts",
          "Clean Animated Slides"
        ]
      },
      "hackathon-projects": {
        title: "Hackathon Projects",
        desc: "Rapidly built full-stack prototypes and working app MVPs ready for live judging demos and showcases.",
        highlights: [
          "Full-Stack Software Prototypes",
          "AI & Web App MVPs",
          "Live Demo Deployment",
          "Technical Documentation"
        ]
      },
      "logo-design": {
        title: "Logo Design",
        desc: "Memorable, scalable brand marks crafted with balanced geometry for both dark and light environments.",
        highlights: [
          "Luxury Brand Identity",
          "Dark & Light Logo Variants",
          "Vector & High-Res Files",
          "Social Media Kit"
        ]
      }
    },
    roles: {
      "Web & App Development": "Web & App Development",
      "AI Video Generation & AI Ad Videos": "AI Video Generation & AI Ad Videos",
      "Creative Video Editing": "Creative Video Editing",
      "Photo Editing & Visual Retouching": "Photo Editing & Visual Retouching"
    },
    focuses: {
      "Full-Stack Web & UI Systems": "Full-Stack Web & UI Systems",
      "Mobile Apps & Interactive Layers": "Mobile Apps & Interactive Layers",
      "Cinematic AI Storytelling & Ads": "Cinematic AI Storytelling & Ads",
      "Pacing, VFX & Color Grading": "Pacing, VFX & Color Grading",
      "Editorial Retouching & Finishing": "Editorial Retouching & Finishing"
    },
    labelPhone: "Phone",
    labelPhone1: "Phone 1",
    labelPhone2: "Phone 2",
    labelPhone3: "Phone 3",
    labelInstagram: "Instagram",
    labelPhoneNumber: "Phone Number",
    labelInstagramInput: "Instagram ID or URL",
    editBtn: "Edit",
    closeEditor: "Close",
    saveBtn: "Save",
    cancelBtn: "Cancel",
    savedStatus: "Contact info saved.",
    formName: "Name",
    formEmail: "Email",
    formService: "Service",
    formChooseService: "Choose service...",
    formBrief: "Description",
    sendInquiry: "Send Inquiry",
    sendingInquiry: "Sending...",
    inquirySentBtn: "Inquiry Sent! ✓",
    inquirySuccess: "Inquiry Sent Successfully! ✓",
    inquiryError: "Unable to send inquiry right now. Please try again shortly.",
    phName: "Your name",
    phEmail: "you@domain.com",
    phBrief: "Project description & timeline...",
    phProjTitle: "e.g. Luxury Brand Launch",
    phProjDesc: "Briefly describe what you built or created..."
  },
  ta: {
    navHome: "முகப்பு",
    navServices: "சேவைகள்",
    navPortfolio: "படைப்புகள்",
    navTeam: "நிறுவனர்கள்",
    navContact: "தொடர்புக்கு",
    settingsTitle: "அமைப்புகள்",
    languageLabel: "மொழி",
    themeLabel: "தீம்",
    darkMode: "டார்க்",
    lightMode: "லைட்",
    aboutTitle: "Arivex Studio பற்றி",
    visionLabel: "நோக்கம் (Vision)",
    visionText: "நிறுவனங்கள், படைப்பாளர்கள் மற்றும் மாணவர்களுக்கு நவீன இணையதளங்கள், செயலிகள் மற்றும் AI காட்சி கதைசொல்லல் மூலம் வலுச்சேர்ப்பது",
    missionLabel: "பணி (Mission)",
    missionText: "புதுமையான, அதிக மாற்றம் தரும் டிஜிட்டல் தயாரிப்புகள், மென்பொருள் தீர்வுகள் மற்றும் படைப்பாற்றல் ஊடகங்களை ஒரே கூரையின் கீழ் வழங்குவது",
    qrTitle: "இணையதள QR குறியீடு",
    downloadQr: "QR பதிவிறக்கு",
    exploreServices: "சேவைகளைப் பார்க்க",
    servicesHeading: 'எங்கள் <span class="gold-gradient-text">சேவைகள்</span>',
    portfolioHeading: 'தேர்ந்தெடுத்த <span class="gold-gradient-text">படைப்புகள்</span>',
    teamHeading: '<span class="gold-gradient-text">நிறுவனர்கள்</span>',
    founderBadge: "நிறுவனர்",
    contactHeading: 'இணைந்து <span class="gold-gradient-text">உருவாக்குவோம்</span>',
    settingsHeading: '<span class="gold-gradient-text">அமைப்புகள்</span>',
    exploreCategory: "சேவையைத் தேர்வு செய்க",
    addProject: "திட்டத்தைச் சேர்க்க",
    addProjectTitle: "புதிய திட்டத்தைச் சேர்க்கவும்",
    projTitleLabel: "திட்டத்தின் பெயர்",
    projCategoryLabel: "பிரிவு",
    projDescLabel: "விளக்கம்",
    projUrlLabel: "இணையதள / வீடியோ இணைப்பு (விருப்பம்)",
    projFileLabel: "படம் அல்லது வீடியோ பதிவேற்றம் (விருப்பம்)",
    chooseFile: "படம் அல்லது வீடியோ கோப்பைத் தேர்ந்தெடுக்கவும்...",
    saveProjectBtn: "திட்டத்தைச் சேமி",
    viewDetails: "விவரங்கள்",
    openLink: "இணைப்பைத் திற",
    inquireNow: "தொடர்பு கொள்ள",
    noProjectsAll: "இன்னும் திட்டங்கள் இல்லை",
    noProjectsIn: "திட்டங்கள் இல்லை:",
    catAll: "அனைத்தும்",
    catWeb: "இணையதளங்கள் & செயலிகள்",
    catAi: "AI வீடியோக்கள்",
    catEdit: "வீடியோ எடிட்டிங்",
    catPhoto: "ஃபோட்டோ எடிட்டிங்",
    svcWebTitle: "இணையதளம் & செயலி உருவாக்கம்",
    svcAiTitle: "AI வீடியோ உருவாக்கம்",
    svcEditTitle: "வீடியோ எடிட்டிங்",
    svcPhotoTitle: "ஃபோட்டோ எடிட்டிங்",
    services: {
      "web-app": {
        title: "இணையதளம் & செயலி உருவாக்கம்",
        desc: "வேகமான, நவீன இணையதளங்கள், டாஷ்போர்டுகள் மற்றும் மொபைல் செயலிகளை வடிவமைத்து உருவாக்குகிறோம்.",
        highlights: ["தனிப்பயன் இணைய செயலிகள்", "மொபைல் ஆப் (iOS & Android)", "UI/UX வடிவமைப்பு", "API & கிளவுட் அமைப்பு"]
      },
      "ai-video": {
        title: "AI வீடியோ உருவாக்கம்",
        desc: "பார்வையாளர்களைக் கவரும் சினிமா தர AI விளம்பரப் படங்கள் மற்றும் காட்சி கதைசொல்லல் வீடியோக்கள்.",
        highlights: ["AI விளம்பர வீடியோக்கள்", "சினிமாட்டிக் AI கதைசொல்லல்", "தனிப்பயன் AI அவதார்கள்", "பிராண்ட் ப்ரோமோ காட்சிகள்"]
      },
      "video-editing": {
        title: "படைப்பாற்றல் வீடியோ எடிட்டிங்",
        desc: "துல்லியமான கட்டிங், மோஷன் கிராபிக்ஸ் மற்றும் சினிமா கலர் கிரேடிங் கொண்ட உயர்-தர எடிட்கள்.",
        highlights: ["Instagram ரீல்ஸ் & ஷார்ட்ஸ்", "YouTube முழு வீடியோக்கள்", "மோஷன் கிராபிக்ஸ் & VFX", "கலர் கிரேடிங் & ஒலி"]
      },
      "photo-editing": {
        title: "ஃபோட்டோ எடிட்டிங் & ரீடச்சிங்",
        desc: "ஸ்டுடியோ தர போர்ட்ரெய்ட் ரீடச்சிங், தயாரிப்பு புகைப்பட மேம்பாடு மற்றும் வண்ண மெருகூட்டல்.",
        highlights: ["போர்ட்ரெய்ட் ரீடச்சிங்", "தயாரிப்பு புகைப்பட மேம்பாடு", "பின்னணி & பொருள் நீக்கம்", "வண்ணத் திருத்தம்"]
      },
      "thumbnail-design": {
        title: "தம்ப்நெயில் வடிவமைப்பு",
        desc: "அதிக கிளிக்குகளைப் பெறும் YouTube மற்றும் சமூக ஊடக தம்ப்நெயில் வடிவமைப்புகள்.",
        highlights: ["உயர்-CTR YouTube தம்ப்நெயில்", "தனிப்பயன் எழுத்துரு & ஒளிர்வு", "கேமிங் & டெக் தம்ப்நெயில்", "A/B சோதனை வடிவங்கள்"]
      },
      "landing-pages": {
        title: "லேண்டிங் பக்கங்கள்",
        desc: "பார்வையாளர்களை வாடிக்கையாளர்களாக மாற்றும் வேகமான, நவீன விற்பனை இணையப் பக்கங்கள்.",
        highlights: ["உயர் மாற்ற விற்பனை பக்கங்கள்", "வேகமான ரெஸ்பான்சிவ் வடிவம்", "லீட் சேகரிப்பு இணைப்பு", "SEO & வேக மேம்பாடு"]
      },
      "website-redesign": {
        title: "இணையதள மறுவடிவமைப்பு",
        desc: "பழைய இணையதளங்களை நவீன, மொபைல்-நட்பு ஆடம்பர அனுபவங்களாக மாற்றுகிறோம்.",
        highlights: ["நவீன UI/UX புதுப்பிப்பு", "மொபைல் சீரமைப்பு", "டார்க்/லைட் தீம் மேம்பாடு", "செயல்திறன் உயர்வு"]
      },
      "pitch-decks": {
        title: "PPT & பிட்ச் டெக்",
        desc: "முதலீட்டாளர் மற்றும் வணிக விளக்கக்காட்சிகளைத் தெளிவான கதைசொல்லலுடன் வடிவமைக்கிறோம்.",
        highlights: ["ஸ்டார்ட்அப் பிட்ச் டெக்", "நிறுவன விளக்கக்காட்சிகள்", "இன்போகிராபிக்ஸ் & வரைபடம்", "அனிமேட்டட் ஸ்லைடுகள்"]
      },
      "hackathon-projects": {
        title: "ஹேக்கத்தான் திட்டங்கள்",
        desc: "நேரடி டெமோ மற்றும் காட்சிகளுக்கான முழுமையான மென்பொருள் & செயலி புரோட்டோடைப்கள்.",
        highlights: ["ஃபுல்-ஸ்டாக் புரோட்டோடைப்", "AI & இணைய ஆப் MVP", "நேரடி டெமோ வெளியீடு", "தொழில்நுட்ப ஆவணம்"]
      },
      "logo-design": {
        title: "லோகோ வடிவமைப்பு",
        desc: "டார்க் மற்றும் லைட் சூழல்களில் தனித்து நிற்கும் நினைவுகூரக்கூடிய பிராண்ட் சின்னங்கள்.",
        highlights: ["ஆடம்பர பிராண்ட் அடையாளம்", "டார்க் & லைட் லோகோக்கள்", "வெக்டர் & உயர்-தர கோப்புகள்", "சமூக ஊடக தொகுப்பு"]
      }
    },
    roles: {
      "Web & App Development": "இணையதளம் & செயலி உருவாக்கம்",
      "AI Video Generation & AI Ad Videos": "AI வீடியோ & AI விளம்பர வீடியோக்கள்",
      "Creative Video Editing": "படைப்பாற்றல் வீடியோ எடிட்டிங்",
      "Photo Editing & Visual Retouching": "ஃபோட்டோ எடிட்டிங் & ரீடச்சிங்"
    },
    focuses: {
      "Full-Stack Web & UI Systems": "ஃபுல்-ஸ்டாக் & UI சிஸ்டம்ஸ்",
      "Mobile Apps & Interactive Layers": "மொபைல் செயலிகள் & UI லேயர்ஸ்",
      "Cinematic AI Storytelling & Ads": "சினிமாட்டிக் AI கதைசொல்லல் & விளம்பரம்",
      "Pacing, VFX & Color Grading": "எடிட்டிங், VFX & கலர் கிரேடிங்",
      "Editorial Retouching & Finishing": "ரீடச்சிங் & ஃபினிஷிங்"
    },
    labelPhone: "தொலைபேசி",
    labelPhone1: "தொலைபேசி 1",
    labelPhone2: "தொலைபேசி 2",
    labelPhone3: "தொலைபேசி 3",
    labelInstagram: "இன்ஸ்டாகிராம்",
    labelPhoneNumber: "தொலைபேசி எண்",
    labelInstagramInput: "இன்ஸ்டாகிராம் ID அல்லது இணைப்பு",
    editBtn: "திருத்து",
    closeEditor: "மூடு",
    saveBtn: "சேமி",
    cancelBtn: "ரத்து",
    savedStatus: "தொடர்பு விவரங்கள் சேமிக்கப்பட்டன.",
    formName: "பெயர்",
    formEmail: "மின்னஞ்சல்",
    formService: "சேவை",
    formChooseService: "சேவையைத் தேர்ந்தெடுக்கவும்...",
    formBrief: "விளக்கம்",
    sendInquiry: "செய்தி அனுப்பவும்",
    sendingInquiry: "அனுப்புகிறது...",
    inquirySentBtn: "அனுப்பப்பட்டது! ✓",
    inquirySuccess: "கோரிக்கை வெற்றிகரமாக அனுப்பப்பட்டது! எங்கள் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.",
    inquiryError: "தற்போது கோரிக்கையை அனுப்ப முடியவில்லை. சற்று நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.",
    phName: "உங்கள் பெயர்",
    phEmail: "you@domain.com",
    phBrief: "திட்ட விளக்கம் மற்றும் கால அவகாசம்...",
    phProjTitle: "எ.கா. பிராண்ட் அறிமுக இணையதளம்",
    phProjDesc: "உங்கள் திட்டத்தைப் பற்றி சுருக்கமாக எழுதுங்கள்..."
  }
};

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

const CATEGORIES_STORAGE_KEY = "arivex_custom_categories";

function loadCustomCategories() {
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((c) => typeof c === "string" && c.trim()) : [];
  } catch {
    return [];
  }
}

function getAllPortfolioCategories() {
  const seen = new Set(PORTFOLIO_CATEGORIES.map((c) => c.toLowerCase()));
  const merged = [...PORTFOLIO_CATEGORIES];
  // Include any custom category saved locally AND any category discovered on Firestore cloud projects
  const extra = [
    ...loadCustomCategories(),
    ...cloudProjects.map((p) => p.category).filter(Boolean)
  ];
  extra.forEach((cat) => {
    const clean = String(cat).trim();
    if (clean && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      merged.push(clean);
    }
  });
  return merged;
}

function getCategoryLabel(cat) {
  if (cat === "All") return t("catAll");
  const svc = SERVICES.find((s) => s.title === cat);
  if (svc && I18N[currentLang] && I18N[currentLang].services[svc.id]) {
    return I18N[currentLang].services[svc.id].title;
  }
  const legacyMap = {
    "Websites & Apps": "catWeb",
    "AI Videos": "catAi",
    "Video Editing": "catEdit",
    "Photo Editing": "catPhoto"
  };
  return legacyMap[cat] ? t(legacyMap[cat]) : cat;
}

/* ============================================================
   LOCAL INQUIRY LOG (Read on standalone Founder Portal)
   ============================================================ */
function loadInquiries() {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveInquiries(list) {
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(list));
  } catch { /* ignore */ }
}

function addInquiryToInbox(data) {
  const list = loadInquiries();
  list.unshift({
    id: `inq-${Date.now()}`,
    name: data.name,
    email: data.email,
    service: data.service,
    details: data.details,
    timestamp: new Date().toLocaleString([], {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    }),
    read: false
  });
  saveInquiries(list);
}

/* ============================================================
   CONTACT INFO — Phone (tel:) & Instagram + Notification Email
   ============================================================ */
let cloudContact = null;
let contactUnsubscribe = null;

function loadContactInfo() {
  const defaults = {
    phone1: AGENCY_CONFIG.phoneDisplay || AGENCY_CONFIG.phoneNumber || "+91 00000 00000",
    phone2: AGENCY_CONFIG.phoneDisplay2 || AGENCY_CONFIG.phoneNumber2 || "+91 00000 00001",
    phone3: AGENCY_CONFIG.phoneDisplay3 || AGENCY_CONFIG.phoneNumber3 || "+91 00000 00002",
    instagram: AGENCY_CONFIG.instagramHandle || "@your_instagram_id",
    notifyEmail: AGENCY_CONFIG.notifyEmail || "arivexstudio@gmail.com"
  };
  return {
    phone1: (cloudContact && (cloudContact.phone1 || cloudContact.phone)) || defaults.phone1,
    phone2: cloudContact && cloudContact.phone2 !== undefined ? cloudContact.phone2 : defaults.phone2,
    phone3: cloudContact
      ? (cloudContact.phone3 || cloudContact.phoneNumber3 || "")
      : defaults.phone3,
    instagram: (cloudContact && (cloudContact.instagram || cloudContact.instagramId || cloudContact.insta)) || defaults.instagram,
    notifyEmail: defaults.notifyEmail
  };
}

function initCloudContact() {
  if (contactUnsubscribe) return;
  try {
    contactUnsubscribe = onSnapshot(
      contactDocRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() || {};
          cloudContact = data;
          console.info("[Arivex Studio] Loaded contact details from Firestore:", data);
          applyContactLinks();

          // Explicitly render Phone 1, Phone 2, Phone 3 & Instagram into their exact cards
          const renderPhoneCard = (cardId, textId, footerId, rawVal) => {
            const val = String(rawVal || "").trim();
            const card = document.getElementById(cardId);
            const textEl = document.getElementById(textId);
            const footerEl = document.getElementById(footerId);
            const telHref = val ? `tel:${val.replace(/[^\d+]/g, "")}` : "";
            if (textEl) textEl.textContent = val;
            if (footerEl) footerEl.textContent = val;
            if (card) {
              if (val) card.setAttribute("href", telHref);
              card.hidden = !val;
            }
          };

          renderPhoneCard("contactPhone1", "phone1Display", "footerPhone1", data.phone1 || data.phone);
          renderPhoneCard("contactPhone2", "phone2Display", "footerPhone2", data.phone2);
          renderPhoneCard("contactPhone3", "publicPhone3", "footerPhone3", data.phone3 || data.phoneNumber3);

          const igVal = String(data.instagram || data.instagramId || data.insta || "").trim();
          const igCard = document.getElementById("contactInsta");
          if (igCard && igVal) {
            const ig = normalizeInstagram(igVal);
            igCard.setAttribute("href", ig.url);
            const igText = document.getElementById("instagramHandle");
            if (igText) igText.textContent = ig.handle;
          }
        }
      },
      (err) => {
        const code = err && err.code ? `[${err.code}] ` : "";
        const detail = `${code}${(err && err.message) || "Check Firestore Rules for /settings/contact."}`;
        console.error("[Arivex Studio] Firestore contact sync error:", detail, err);
        showInquiryToast(`Contact sync error: ${detail}`, true);
      }
    );
  } catch (err) {
    console.error("[Arivex Studio] Firestore contact listener exception:", err);
  }
}

function normalizeInstagram(input) {
  const clean = (input || "").trim();
  if (!clean) {
    return { handle: "@your_instagram_id", url: "https://instagram.com/your_instagram_id" };
  }
  if (/^https?:\/\//i.test(clean)) {
    const match = clean.match(/instagram\.com\/([^/?#]+)/i);
    return { handle: match ? `@${match[1]}` : clean, url: clean };
  }
  const handle = clean.replace(/^@/, "").replace(/\s+/g, "");
  return { handle: `@${handle}`, url: `https://instagram.com/${handle}` };
}

function applyContactLinks() {
  const info = loadContactInfo();
  const ig = normalizeInstagram(info.instagram);
  const telHref1 = `tel:${(info.phone1 || "").replace(/[^\d+]/g, "")}`;
  const telHref2 = `tel:${(info.phone2 || "").replace(/[^\d+]/g, "")}`;
  const telHref3 = `tel:${(info.phone3 || "").replace(/[^\d+]/g, "")}`;

  document.querySelectorAll(".js-phone1-link").forEach((a) => {
    a.setAttribute("href", telHref1);
    a.hidden = !info.phone1;
  });
  document.querySelectorAll(".js-phone2-link").forEach((a) => {
    a.setAttribute("href", telHref2);
    a.hidden = !info.phone2;
  });
  document.querySelectorAll(".js-phone3-link").forEach((a) => {
    a.setAttribute("href", telHref3);
    a.hidden = !info.phone3;
  });
  document.querySelectorAll(".js-instagram-link").forEach((a) => a.setAttribute("href", ig.url));

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("phone1Display", info.phone1);
  setText("phone2Display", info.phone2);
  setText("publicPhone3", info.phone3);
  setText("footerPhone1", info.phone1);
  setText("footerPhone2", info.phone2);
  setText("footerPhone3", info.phone3);
  setText("instagramHandle", ig.handle);
  setText("footerInstagram", ig.handle);
  setText("currentYear", new Date().getFullYear());
}

/* ============================================================
   LUXURY TOAST CONFIRMATION ALERT
   ============================================================ */

let toastTimer = null;
function showInquiryToast(message, isError = false) {
  const toast = document.getElementById("inquiryToast");
  const textEl = document.getElementById("inquiryToastText");
  if (!toast || !textEl) return;
  textEl.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

/* ============================================================
   DARK / LIGHT THEME TOGGLE & DYNAMIC LOGO SWITCHING
   ============================================================ */
function applyTheme(mode) {
  const theme = mode === "light" ? "light" : "dark";
  const isLight = theme === "light";
  document.documentElement.setAttribute("data-theme", theme);
  document.body.classList.toggle("light-mode", isLight);
  try { localStorage.setItem(THEME_STORAGE_KEY, theme); } catch { /* ignore */ }

  document.querySelectorAll(".theme-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-theme-mode") === theme);
  });

  // Explicitly switch header brandLogo + footer logo + favicon between exact root PNG files
  const logoSrc = isLight ? "./logo-light.png" : "./logo-dark.png";
  const brandLogo = document.getElementById("brandLogo");
  if (brandLogo) {
    brandLogo.dataset.fb = "";
    brandLogo.style.filter = "none";
    brandLogo.setAttribute("src", logoSrc);
  }
  document.querySelectorAll(".js-brand-logo").forEach((img) => {
    img.dataset.fb = "";
    img.style.filter = "none";
    img.setAttribute("src", logoSrc);
  });
  document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], #appFavicon').forEach((link) => {
    link.setAttribute("href", logoSrc);
  });
  const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
  if (appleIcon) appleIcon.setAttribute("href", logoSrc);

  // Re-render crisp local QR code on theme switch so it never turns blank
  if (typeof renderWebsiteQrCode === "function") renderWebsiteQrCode();
}

/* ============================================================
   COLLAPSIBLE 'ABOUT ARIVEX STUDIO' ACCORDION (Hidden by Default)
   ============================================================ */
function initAboutAccordion() {
  const btn = document.getElementById("aboutToggleBtn");
  const body = document.getElementById("aboutBody");
  if (!btn || !body) return;

  btn.addEventListener("click", () => {
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isExpanded));
    body.hidden = isExpanded;
  });
}

/* Prevent iOS Safari pinch zoom for native Play Store app feel */
function initZoomLock() {
  document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });
  document.addEventListener("gesturechange", (e) => e.preventDefault(), { passive: false });
}

function initThemeSwitcher() {
  document.querySelectorAll(".theme-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-theme-mode"));
    });
  });

  let saved = "dark";
  try { saved = localStorage.getItem(THEME_STORAGE_KEY) || "dark"; } catch { /* ignore */ }
  applyTheme(saved);
}

/* ============================================================
   SYNC CONTACT SERVICE DROPDOWN WITH ALL 10 SERVICES
   ============================================================ */
function populateServiceSelect() {
  const select = document.getElementById("serviceSelect");
  if (!select) return;
  const previous = select.value;
  const optionsHtml = SERVICES.map((service) => {
    const loc = (I18N[currentLang] && I18N[currentLang].services[service.id]) || null;
    const label = loc ? loc.title : service.title;
    return `<option value="${service.title}">${label}</option>`;
  }).join("");
  select.innerHTML = `<option value="" disabled ${previous ? "" : "selected"}>${t("formChooseService")}</option>${optionsHtml}`;
  if (previous) select.value = previous;
}

/* ============================================================
   LANGUAGE & SETTINGS PANEL
   ============================================================ */
function applyLanguage(lang) {
  currentLang = lang === "ta" ? "ta" : "en";
  document.documentElement.lang = currentLang;
  try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch { /* ignore */ }

  document.querySelectorAll(".lang-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") el.textContent = val;
  });

  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };
  setHtml("servicesHeading", t("servicesHeading"));
  setHtml("portfolioHeading", t("portfolioHeading"));
  setHtml("teamHeading", t("teamHeading"));
  setHtml("contactHeading", t("contactHeading"));
  setHtml("settingsHeading", t("settingsHeading"));

  const setPh = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("placeholder", val);
  };
  setPh("clientName", t("phName"));
  setPh("clientEmail", t("phEmail"));
  setPh("projectDetails", t("phBrief"));
  setPh("projTitle", t("phProjTitle"));
  setPh("projDesc", t("phProjDesc"));

  renderServices();
  populateServiceSelect();
  renderFilterTabs();
  renderPortfolioContent();
  initCloudPortfolio();
  renderTeam();
}

/* ============================================================
   WEBSITE QR CODE (Scannable Canvas + PNG Download)
   ============================================================ */
function getShareableSiteUrl() {
  return window.location.href.split("#")[0];
}

const WEBSITE_QR_URL = "https://arivex-studio.vercel.app";

function renderWebsiteQrCode() {
  const container = document.getElementById("qrContainer");
  const urlLabel = document.getElementById("qrUrlText");
  if (!container) return;

  if (urlLabel) urlLabel.textContent = WEBSITE_QR_URL;

  const drawWithLib = () => {
    container.innerHTML = "";
    new window.QRCode(container, {
      text: WEBSITE_QR_URL,
      width: 152,
      height: 152,
      colorDark: "#000000",
      colorLight: "#FFFFFF",
      correctLevel: window.QRCode.CorrectLevel.M
    });
    // Keep only the crisp local <canvas> so duplicate blank <img> never interferes
    const canvas = container.querySelector("canvas");
    if (canvas) {
      container.querySelectorAll("img").forEach((img) => img.remove());
    }
  };

  if (typeof window.QRCode === "function") {
    drawWithLib();
    return;
  }

  // Wait briefly for cached/deferred qrcodejs script to finish initializing
  let attempts = 0;
  const retryTimer = setInterval(() => {
    attempts += 1;
    if (typeof window.QRCode === "function") {
      clearInterval(retryTimer);
      drawWithLib();
    } else if (attempts >= 20) {
      clearInterval(retryTimer);
    }
  }, 150);
}

function initWebsiteQrCode() {
  const container = document.getElementById("qrContainer");
  const downloadBtn = document.getElementById("downloadQrBtn");
  if (!container) return;

  renderWebsiteQrCode();
  window.addEventListener("load", renderWebsiteQrCode, { once: true });

  downloadBtn?.addEventListener("click", () => {
    renderWebsiteQrCode();
    const canvas = container.querySelector("canvas");
    if (canvas) {
      const link = document.createElement("a");
      link.download = "arivex-studio-qr.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  });
}

function initSettingsMenu() {
  document.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.addEventListener("click", () => {
      applyLanguage(opt.getAttribute("data-lang"));
    });
  });

  let saved = "en";
  try { saved = localStorage.getItem(LANG_STORAGE_KEY) || "en"; } catch { /* ignore */ }
  applyLanguage(saved);
}

/* ============================================================
   ANTI-COPY PROTECTION
   ============================================================ */
function initAntiCopyProtection() {
  const isEditable = (target) =>
    target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

  document.addEventListener("copy", (e) => { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener("cut", (e) => { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener("contextmenu", (e) => { if (!isEditable(e.target)) e.preventDefault(); });
  document.addEventListener("keydown", (e) => {
    if (isEditable(e.target)) return;
    if ((e.ctrlKey || e.metaKey) && ["c", "x", "a", "u", "s"].includes(e.key.toLowerCase())) {
      e.preventDefault();
    }
  });
}

/* ============================================================
   ICONS & CLICK-ONLY LIQUID RIPPLE
   ============================================================ */
function hydrateIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const key = el.getAttribute("data-icon");
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function bindClickRipples(scope = document) {
  scope.querySelectorAll(".ripple-btn").forEach((el) => {
    if (el.dataset.rippleBound === "true") return;
    el.dataset.rippleBound = "true";

    el.addEventListener("click", (e) => {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

      const wave = document.createElement("span");
      wave.className = "click-ripple";
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${x}px`;
      wave.style.top = `${y}px`;
      el.appendChild(wave);
      wave.addEventListener("animationend", () => wave.remove());
    });
  });
}

/* ============================================================
   REFRESH-SAFE VIEW SWITCHER + GOLDEN SPARKLE BURST
   ============================================================ */
function triggerViewSweep() {
  const sweep = document.getElementById("viewSweep");
  if (!sweep) return;
  sweep.classList.remove("run");
  void sweep.offsetWidth;
  sweep.classList.add("run");
}

function saveActiveView(viewName) {
  try { sessionStorage.setItem(VIEW_STORAGE_KEY, viewName); } catch { /* ignore */ }
}

function readSavedView() {
  const hash = (window.location.hash || "").replace("#", "").toLowerCase();
  if (VIEW_ORDER.includes(hash)) return hash;
  try {
    const saved = sessionStorage.getItem(VIEW_STORAGE_KEY);
    if (saved && VIEW_ORDER.includes(saved)) return saved;
  } catch { /* ignore */ }
  return "home";
}

function switchView(targetView, { animate = true } = {}) {
  if (!VIEW_ORDER.includes(targetView)) return;
  if (targetView === activeView && animate) return;

  const prevPanel = document.querySelector(`.view-panel[data-view="${activeView}"]`);
  const nextPanel = document.querySelector(`.view-panel[data-view="${targetView}"]`);
  if (!nextPanel) return;

  if (animate) triggerViewSweep();

  if (viewLeaveTimer) {
    clearTimeout(viewLeaveTimer);
    document.querySelectorAll(".view-panel.is-leaving").forEach((el) => el.classList.remove("is-leaving"));
  }

  if (prevPanel && prevPanel !== nextPanel) {
    prevPanel.classList.remove("is-active");
    prevPanel.setAttribute("aria-hidden", "true");
    if (animate) {
      prevPanel.classList.add("is-leaving");
      viewLeaveTimer = setTimeout(() => prevPanel.classList.remove("is-leaving"), 400);
    }
  }

  const nextScroller = nextPanel.querySelector(".view-scroll");
  if (nextScroller) nextScroller.scrollTop = 0;

  activeView = targetView;
  document.body.setAttribute("data-active-view", targetView);
  saveActiveView(targetView);

  nextPanel.classList.remove("is-leaving");
  nextPanel.classList.add("is-active");
  nextPanel.setAttribute("aria-hidden", "false");

  document.querySelectorAll(".app-tab, .desktop-nav-link").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-view-target") === targetView);
  });

  if (targetView === "settings" && typeof renderWebsiteQrCode === "function") {
    renderWebsiteQrCode();
  }
}

function spawnNavSparkleBurst(tabEl) {
  if (!tabEl) return;
  tabEl.querySelector(".nav-sparkle-burst")?.remove();

  const burst = document.createElement("span");
  burst.className = "nav-sparkle-burst";
  burst.setAttribute("aria-hidden", "true");

  const core = document.createElement("span");
  core.className = "spark-core";
  burst.appendChild(core);

  const count = 14;
  for (let i = 0; i < count; i++) {
    const spark = document.createElement("span");
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const dist = 24 + Math.random() * 28;
    const tx = (Math.cos(angle) * dist).toFixed(1);
    const ty = (Math.sin(angle) * dist).toFixed(1);
    const sz = i % 3 === 0 ? 7 : 3.5 + Math.random() * 2.5;

    spark.className = i % 3 === 0 ? "spark spark-star" : "spark";
    spark.style.setProperty("--tx", `${tx}px`);
    spark.style.setProperty("--ty", `${ty}px`);
    spark.style.setProperty("--sz", `${sz.toFixed(1)}px`);
    spark.style.setProperty("--delay", `${Math.floor(Math.random() * 65)}ms`);
    spark.style.setProperty("--rot", `${Math.floor(60 + Math.random() * 140)}deg`);
    burst.appendChild(spark);
  }

  tabEl.appendChild(burst);
  setTimeout(() => burst.remove(), 880);
}

function initViewSwitcher() {
  document.querySelectorAll("[data-view-target]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const target = trigger.getAttribute("data-view-target");
      if (!target) return;
      if (trigger.classList.contains("app-tab") || trigger.classList.contains("desktop-nav-link")) {
        spawnNavSparkleBurst(trigger);
      }
      switchView(target);
    });
  });

  const initialView = readSavedView();
  if (initialView !== "home") switchView(initialView, { animate: false });
}

/* ============================================================
   SERVICES — Wide Horizontal Split Cards + Isometric 3D Graphics
   ============================================================ */
const SERVICE_ILLUSTRATIONS = {
  "web-app": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-wa-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
        <linearGradient id="ill-wa-royal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-royal)"/><stop offset="100%" stop-color="var(--ill-gold)"/></linearGradient>
      </defs>
      <ellipse cx="184" cy="202" rx="134" ry="18" fill="var(--ill-shadow)"/>
      <polygon points="184,126 308,164 184,202 60,164" fill="var(--ill-base)" stroke="var(--ill-border)" stroke-width="1.2"/>
      <!-- Isometric Browser Dashboard -->
      <g transform="translate(52,32)">
        <rect x="0" y="0" width="210" height="134" rx="14" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.5"/>
        <path d="M0 14C0 6.27 6.27 0 14 0H196C203.73 0 210 6.27 210 14V26H0V14Z" fill="var(--ill-surface-2)"/>
        <circle cx="16" cy="13" r="3.5" fill="var(--ill-gold)"/>
        <circle cx="28" cy="13" r="3.5" fill="var(--ill-royal)" opacity="0.8"/>
        <circle cx="40" cy="13" r="3.5" fill="var(--ill-muted)" opacity="0.5"/>
        <rect x="58" y="9" width="96" height="8" rx="4" fill="var(--ill-line)"/>
        <!-- Sidebar + Main Dashboard -->
        <rect x="14" y="38" width="44" height="82" rx="8" fill="var(--ill-surface-2)"/>
        <rect x="21" y="48" width="30" height="6" rx="3" fill="url(#ill-wa-gold)"/>
        <rect x="21" y="61" width="24" height="5" rx="2.5" fill="var(--ill-line)"/>
        <rect x="21" y="73" width="28" height="5" rx="2.5" fill="var(--ill-line)"/>
        <rect x="21" y="85" width="20" height="5" rx="2.5" fill="var(--ill-line)"/>
        <!-- Main Charts -->
        <rect x="68" y="38" width="128" height="44" rx="8" fill="var(--ill-surface-2)"/>
        <path d="M78 72 L98 62 L118 66 L142 49 L164 55 L186 44" stroke="url(#ill-wa-gold)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="142" cy="49" r="3.5" fill="var(--ill-gold)"/>
        <circle cx="186" cy="44" r="3.5" fill="var(--ill-royal)"/>
        <rect x="68" y="90" width="60" height="30" rx="7" fill="var(--ill-surface-2)"/>
        <rect x="78" y="99" width="24" height="5" rx="2.5" fill="var(--ill-gold)"/>
        <rect x="78" y="109" width="40" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="136" y="90" width="60" height="30" rx="7" fill="var(--ill-surface-2)"/>
        <rect x="146" y="106" width="7" height="9" rx="2" fill="var(--ill-line)"/>
        <rect x="157" y="101" width="7" height="14" rx="2" fill="var(--ill-royal)" opacity="0.8"/>
        <rect x="168" y="96" width="7" height="19" rx="2" fill="url(#ill-wa-gold)"/>
        <rect x="179" y="103" width="7" height="12" rx="2" fill="var(--ill-gold)" opacity="0.6"/>
      </g>
      <!-- Floating Mobile Phone -->
      <g transform="translate(232,68) rotate(5)">
        <rect x="0" y="0" width="68" height="114" rx="14" fill="var(--ill-card)" stroke="url(#ill-wa-gold)" stroke-width="2"/>
        <rect x="22" y="6" width="24" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="9" y="18" width="50" height="30" rx="7" fill="url(#ill-wa-royal)" opacity="0.9"/>
        <rect x="16" y="28" width="26" height="4" rx="2" fill="#FFFFFF" opacity="0.9"/>
        <rect x="16" y="36" width="18" height="3" rx="1.5" fill="#FFFFFF" opacity="0.6"/>
        <rect x="9" y="55" width="50" height="18" rx="5" fill="var(--ill-surface-2)"/>
        <rect x="15" y="62" width="28" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="9" y="79" width="50" height="18" rx="5" fill="var(--ill-surface-2)"/>
        <rect x="15" y="86" width="22" height="4" rx="2" fill="var(--ill-gold)"/>
      </g>
      <!-- Floating Cloud API Chip -->
      <g transform="translate(22,124)">
        <rect x="0" y="0" width="64" height="34" rx="10" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.3"/>
        <path d="M18 22H31C33.5 22 35.5 20.1 35.5 17.8C35.5 15.7 33.9 13.9 31.8 13.6C31 10.6 28.2 8.5 25 8.5C21.1 8.5 18 11.4 17.8 15.1C15.6 15.4 14 17.2 14 19.3C14 20.9 15.7 22 18 22Z" fill="url(#ill-wa-gold)" transform="translate(7,2) scale(0.85)"/>
      </g>
      <!-- Code Bracket Badge -->
      <g transform="translate(242,22)">
        <rect x="0" y="0" width="58" height="32" rx="10" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.3"/>
        <path d="M21 11L15 16L21 21M37 11L43 16L37 21M31 9L27 23" stroke="var(--ill-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,

  "ai-video": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-av-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
        <radialGradient id="ill-av-orb" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="var(--ill-gold)" stop-opacity="0.75"/><stop offset="60%" stop-color="var(--ill-royal)" stop-opacity="0.28"/><stop offset="100%" stop-color="var(--ill-royal)" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="180" cy="202" rx="128" ry="17" fill="var(--ill-shadow)"/>
      <circle cx="180" cy="110" r="88" fill="url(#ill-av-orb)"/>
      <!-- Angled Film Strip Background -->
      <g transform="translate(36,112) rotate(-14)">
        <rect x="0" y="0" width="124" height="46" rx="8" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.2"/>
        <rect x="10" y="8" width="28" height="30" rx="4" fill="var(--ill-surface-2)"/>
        <rect x="46" y="8" width="28" height="30" rx="4" fill="var(--ill-royal)" opacity="0.35"/>
        <rect x="82" y="8" width="28" height="30" rx="4" fill="url(#ill-av-gold)" opacity="0.45"/>
      </g>
      <!-- Center Cinema Frame -->
      <g transform="translate(88,44)">
        <rect x="0" y="0" width="184" height="122" rx="16" fill="var(--ill-card)" stroke="url(#ill-av-gold)" stroke-width="2"/>
        <rect x="12" y="12" width="160" height="82" rx="10" fill="var(--ill-surface-2)"/>
        <!-- Abstract Mountain + Sun Cinema Scene -->
        <circle cx="128" cy="36" r="14" fill="url(#ill-av-gold)" opacity="0.85"/>
        <path d="M12 86 L58 46 L96 74 L126 52 L172 86 Z" fill="var(--ill-royal)" opacity="0.38"/>
        <path d="M12 94 L72 58 L120 94 Z" fill="url(#ill-av-gold)" opacity="0.3"/>
        <!-- Play Orb -->
        <circle cx="92" cy="53" r="21" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.8"/>
        <polygon points="87,43 103,53 87,63" fill="url(#ill-av-gold)"/>
        <!-- Progress Bar -->
        <rect x="14" y="104" width="156" height="6" rx="3" fill="var(--ill-line)"/>
        <rect x="14" y="104" width="98" height="6" rx="3" fill="url(#ill-av-gold)"/>
        <circle cx="112" cy="107" r="5" fill="var(--ill-gold)"/>
      </g>
      <!-- AI Sparkle Core Badge -->
      <g transform="translate(248,26)">
        <rect x="0" y="0" width="66" height="66" rx="18" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.6"/>
        <path d="M33 13L37.5 27.5L52 32L37.5 36.5L33 51L28.5 36.5L14 32L28.5 27.5L33 13Z" fill="url(#ill-av-gold)"/>
        <circle cx="49" cy="17" r="3" fill="var(--ill-royal)"/>
      </g>
      <!-- Floating AI Avatar Chip -->
      <g transform="translate(226,144)">
        <rect x="0" y="0" width="96" height="36" rx="12" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.3"/>
        <circle cx="20" cy="18" r="10" fill="var(--ill-royal)" opacity="0.32" stroke="var(--ill-gold)" stroke-width="1.2"/>
        <circle cx="20" cy="15.5" r="3.2" fill="var(--ill-gold)"/>
        <path d="M13.5 24C14.8 21.2 17.2 20 20 20C22.8 20 25.2 21.2 26.5 24" stroke="var(--ill-gold)" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="38" y="12" width="44" height="5" rx="2.5" fill="var(--ill-gold)"/>
        <rect x="38" y="21" width="30" height="4" rx="2" fill="var(--ill-line)"/>
      </g>
      <!-- 4K AI Badge -->
      <g transform="translate(46,42)">
        <rect x="0" y="0" width="52" height="28" rx="9" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.3"/>
        <text x="26" y="18" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="var(--ill-gold)">AI 4K</text>
      </g>
    </svg>`,

  "video-editing": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-ve-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="204" rx="134" ry="16" fill="var(--ill-shadow)"/>
      <!-- Main Editor Deck -->
      <g transform="translate(46,32)">
        <rect x="0" y="0" width="268" height="160" rx="16" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.5"/>
        <!-- Preview Window -->
        <rect x="14" y="14" width="166" height="72" rx="10" fill="var(--ill-surface-2)" stroke="var(--ill-line)" stroke-width="1"/>
        <circle cx="97" cy="50" r="18" fill="var(--ill-card)" stroke="url(#ill-ve-gold)" stroke-width="1.8"/>
        <polygon points="92,41 107,50 92,59" fill="url(#ill-ve-gold)"/>
        <!-- Side Color Scopes -->
        <rect x="192" y="14" width="62" height="72" rx="10" fill="var(--ill-surface-2)"/>
        <circle cx="223" cy="40" r="16" stroke="url(#ill-ve-gold)" stroke-width="4" stroke-dasharray="28 14"/>
        <circle cx="223" cy="40" r="16" stroke="var(--ill-royal)" stroke-width="4" stroke-dasharray="18 32" stroke-dashoffset="-32"/>
        <rect x="204" y="66" width="38" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="204" y="74" width="26" height="4" rx="2" fill="var(--ill-gold)"/>
        <!-- Multi-track NLE Timeline -->
        <rect x="14" y="96" width="240" height="50" rx="8" fill="var(--ill-surface-2)"/>
        <rect x="22" y="103" width="64" height="10" rx="3" fill="url(#ill-ve-gold)" opacity="0.9"/>
        <rect x="92" y="103" width="84" height="10" rx="3" fill="var(--ill-royal)" opacity="0.72"/>
        <rect x="182" y="103" width="62" height="10" rx="3" fill="var(--ill-gold)" opacity="0.58"/>
        <rect x="34" y="118" width="96" height="9" rx="3" fill="var(--ill-royal)" opacity="0.46"/>
        <rect x="136" y="118" width="108" height="9" rx="3" fill="url(#ill-ve-gold)" opacity="0.75"/>
        <!-- Audio Waveform -->
        <g stroke="var(--ill-gold)" stroke-width="2" stroke-linecap="round" opacity="0.85">
          <line x1="26" y1="134" x2="26" y2="140"/><line x1="34" y1="132" x2="34" y2="142"/>
          <line x1="42" y1="135" x2="42" y2="139"/><line x1="50" y1="131" x2="50" y2="142"/>
          <line x1="58" y1="133" x2="58" y2="141"/><line x1="66" y1="134" x2="66" y2="140"/>
          <line x1="74" y1="131" x2="74" y2="142"/><line x1="82" y1="133" x2="82" y2="140"/>
          <line x1="120" y1="133" x2="120" y2="141"/><line x1="128" y1="131" x2="128" y2="142"/>
          <line x1="136" y1="134" x2="136" y2="140"/><line x1="144" y1="131" x2="144" y2="142"/>
          <line x1="152" y1="132" x2="152" y2="141"/><line x1="160" y1="135" x2="160" y2="139"/>
          <line x1="186" y1="132" x2="186" y2="142"/><line x1="194" y1="134" x2="194" y2="140"/>
          <line x1="202" y1="131" x2="202" y2="142"/><line x1="210" y1="133" x2="210" y2="140"/>
          <line x1="218" y1="135" x2="218" y2="139"/><line x1="226" y1="132" x2="226" y2="142"/>
        </g>
        <!-- Playhead Line -->
        <line x1="112" y1="92" x2="112" y2="148" stroke="var(--ill-gold)" stroke-width="2"/>
        <polygon points="107,90 117,90 112,97" fill="var(--ill-gold)"/>
      </g>
      <!-- Floating Clapperboard Badge -->
      <g transform="translate(22,18) rotate(-8)">
        <rect x="0" y="0" width="56" height="44" rx="10" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.5"/>
        <rect x="0" y="0" width="56" height="14" rx="6" fill="url(#ill-ve-gold)"/>
        <line x1="14" y1="0" x2="8" y2="14" stroke="var(--ill-card)" stroke-width="3"/>
        <line x1="30" y1="0" x2="24" y2="14" stroke="var(--ill-card)" stroke-width="3"/>
        <line x1="46" y1="0" x2="40" y2="14" stroke="var(--ill-card)" stroke-width="3"/>
        <rect x="10" y="24" width="36" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="10" y="32" width="22" height="4" rx="2" fill="var(--ill-gold)"/>
      </g>
      <!-- Reels Ratio Pill -->
      <g transform="translate(274,14)">
        <rect x="0" y="0" width="60" height="30" rx="9" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.3"/>
        <text x="30" y="19" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="var(--ill-gold)">9:16 • 60</text>
      </g>
    </svg>`,

  "photo-editing": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-pe-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="204" rx="126" ry="16" fill="var(--ill-shadow)"/>
      <!-- Back Layer Plate -->
      <g transform="translate(56,28) rotate(-6)">
        <rect x="0" y="0" width="150" height="154" rx="16" fill="var(--ill-surface-2)" stroke="var(--ill-border)" stroke-width="1.2"/>
      </g>
      <!-- Main Studio Photo Frame -->
      <g transform="translate(76,34)">
        <rect x="0" y="0" width="164" height="152" rx="16" fill="var(--ill-card)" stroke="url(#ill-pe-gold)" stroke-width="2"/>
        <rect x="12" y="12" width="140" height="104" rx="10" fill="var(--ill-surface-2)"/>
        <!-- Portrait Silhouette Composition -->
        <circle cx="82" cy="50" r="21" fill="url(#ill-pe-gold)" opacity="0.28"/>
        <circle cx="82" cy="48" r="14" fill="var(--ill-gold)" opacity="0.82"/>
        <path d="M44 108C50 82 65 72 82 72C99 72 114 82 120 108Z" fill="var(--ill-royal)" opacity="0.48"/>
        <!-- Before/After Split Line -->
        <line x1="82" y1="12" x2="82" y2="116" stroke="var(--ill-gold)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="82" cy="64" r="9" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.6"/>
        <path d="M79 64H85M82 61V67" stroke="var(--ill-gold)" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Bottom Caption Bars -->
        <rect x="14" y="126" width="84" height="6" rx="3" fill="var(--ill-gold)"/>
        <rect x="14" y="137" width="54" height="4" rx="2" fill="var(--ill-line)"/>
        <circle cx="142" cy="133" r="8" fill="var(--ill-royal)" opacity="0.4"/>
      </g>
      <!-- Floating Tone Curve & Sliders Panel -->
      <g transform="translate(216,54)">
        <rect x="0" y="0" width="108" height="118" rx="14" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.4"/>
        <rect x="12" y="12" width="84" height="46" rx="8" fill="var(--ill-surface-2)"/>
        <path d="M16 54 C38 50 56 26 92 18" stroke="url(#ill-pe-gold)" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="48" cy="38" r="3.5" fill="var(--ill-gold)"/>
        <circle cx="76" cy="24" r="3.5" fill="var(--ill-royal)"/>
        <!-- Sliders -->
        <rect x="12" y="70" width="84" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="12" y="70" width="56" height="4" rx="2" fill="url(#ill-pe-gold)"/>
        <circle cx="68" cy="72" r="4.5" fill="var(--ill-gold)"/>
        <rect x="12" y="86" width="84" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="12" y="86" width="40" height="4" rx="2" fill="var(--ill-royal)"/>
        <circle cx="52" cy="88" r="4.5" fill="var(--ill-royal)"/>
        <rect x="12" y="102" width="84" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="12" y="102" width="70" height="4" rx="2" fill="var(--ill-gold)"/>
        <circle cx="82" cy="104" r="4.5" fill="var(--ill-gold)"/>
      </g>
      <!-- Aperture Emblem -->
      <g transform="translate(26,118)">
        <circle cx="28" cy="28" r="26" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.5"/>
        <circle cx="28" cy="28" r="14" stroke="url(#ill-pe-gold)" stroke-width="1.8"/>
        <line x1="28" y1="14" x2="38" y2="28" stroke="var(--ill-royal)" stroke-width="1.5"/>
        <line x1="40" y1="35" x2="22" y2="35" stroke="var(--ill-gold)" stroke-width="1.5"/>
        <line x1="16" y1="21" x2="28" y2="14" stroke="var(--ill-gold)" stroke-width="1.5"/>
      </g>
    </svg>`,

  "thumbnail-design": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-td-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="204" rx="130" ry="15" fill="var(--ill-shadow)"/>
      <!-- Variant B Shadow Card -->
      <g transform="translate(76,30) rotate(5)">
        <rect x="0" y="0" width="218" height="126" rx="16" fill="var(--ill-surface-2)" stroke="var(--ill-border)" stroke-width="1.3"/>
      </g>
      <!-- Variant A Main Thumbnail Card -->
      <g transform="translate(50,48) rotate(-3)">
        <rect x="0" y="0" width="228" height="132" rx="16" fill="var(--ill-card)" stroke="url(#ill-td-gold)" stroke-width="2.2"/>
        <rect x="12" y="12" width="204" height="108" rx="10" fill="var(--ill-surface-2)"/>
        <!-- Dramatic Diagonal Glow -->
        <polygon points="12,120 124,12 216,12 104,120" fill="var(--ill-royal)" opacity="0.22"/>
        <!-- Bold Typography Bars -->
        <rect x="26" y="34" width="108" height="16" rx="5" fill="url(#ill-td-gold)"/>
        <rect x="26" y="58" width="84" height="12" rx="4" fill="var(--ill-ink)" opacity="0.88"/>
        <rect x="26" y="78" width="60" height="8" rx="4" fill="var(--ill-royal)" opacity="0.78"/>
        <!-- Play Focal Subject -->
        <circle cx="170" cy="66" r="28" fill="var(--ill-card)" stroke="url(#ill-td-gold)" stroke-width="2"/>
        <polygon points="163,54 184,66 163,78" fill="url(#ill-td-gold)"/>
      </g>
      <!-- High CTR Pill -->
      <g transform="translate(226,20)">
        <rect x="0" y="0" width="102" height="36" rx="12" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.5"/>
        <path d="M16 24L24 16L30 20L40 10" stroke="url(#ill-td-gold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="70" y="22" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="var(--ill-gold)">+CTR</text>
      </g>
      <!-- A/B Variant Tag -->
      <g transform="translate(26,154)">
        <rect x="0" y="0" width="76" height="32" rx="10" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.4"/>
        <text x="38" y="20" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="var(--ill-ink)">A / B TEST</text>
      </g>
    </svg>`,

  "landing-pages": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-lp-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="205" rx="130" ry="15" fill="var(--ill-shadow)"/>
      <!-- Main Sales Page Frame -->
      <g transform="translate(64,22)">
        <rect x="0" y="0" width="212" height="174" rx="16" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.6"/>
        <path d="M0 16C0 7.16 7.16 0 16 0H196C204.84 0 212 7.16 212 16V26H0V16Z" fill="var(--ill-surface-2)"/>
        <circle cx="16" cy="13" r="3.2" fill="var(--ill-gold)"/>
        <circle cx="28" cy="13" r="3.2" fill="var(--ill-royal)"/>
        <rect x="52" y="9" width="108" height="8" rx="4" fill="var(--ill-line)"/>
        <!-- Hero Block -->
        <rect x="16" y="38" width="180" height="62" rx="10" fill="var(--ill-surface-2)"/>
        <rect x="28" y="50" width="96" height="9" rx="4.5" fill="var(--ill-ink)" opacity="0.9"/>
        <rect x="28" y="65" width="76" height="5" rx="2.5" fill="var(--ill-line)"/>
        <rect x="28" y="77" width="66" height="16" rx="8" fill="url(#ill-lp-gold)"/>
        <rect x="136" y="48" width="48" height="42" rx="8" fill="var(--ill-royal)" opacity="0.32" stroke="var(--ill-gold)" stroke-width="1"/>
        <!-- 3 Feature Cards -->
        <rect x="16" y="110" width="54" height="50" rx="8" fill="var(--ill-surface-2)"/>
        <rect x="24" y="120" width="18" height="18" rx="5" fill="url(#ill-lp-gold)" opacity="0.8"/>
        <rect x="24" y="144" width="38" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="79" y="110" width="54" height="50" rx="8" fill="var(--ill-surface-2)"/>
        <rect x="87" y="120" width="18" height="18" rx="5" fill="var(--ill-royal)" opacity="0.72"/>
        <rect x="87" y="144" width="38" height="4" rx="2" fill="var(--ill-line)"/>
        <rect x="142" y="110" width="54" height="50" rx="8" fill="var(--ill-surface-2)"/>
        <rect x="150" y="120" width="18" height="18" rx="5" fill="var(--ill-gold)" opacity="0.65"/>
        <rect x="150" y="144" width="38" height="4" rx="2" fill="var(--ill-line)"/>
      </g>
      <!-- Floating Speed Gauge -->
      <g transform="translate(242,46)">
        <rect x="0" y="0" width="90" height="72" rx="14" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.6"/>
        <path d="M18 52 A27 27 0 0 1 72 52" stroke="var(--ill-line)" stroke-width="7" stroke-linecap="round"/>
        <path d="M18 52 A27 27 0 0 1 68 35" stroke="url(#ill-lp-gold)" stroke-width="7" stroke-linecap="round"/>
        <text x="45" y="53" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="var(--ill-ink)">99</text>
        <text x="45" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="var(--ill-gold)">SPEED</text>
      </g>
      <!-- Lead Captured Badge -->
      <g transform="translate(24,116)">
        <rect x="0" y="0" width="84" height="36" rx="11" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.4"/>
        <circle cx="18" cy="18" r="8" fill="url(#ill-lp-gold)"/>
        <path d="M14.5 18L17 20.5L21.5 15.5" stroke="#0B0A08" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="32" y="13" width="40" height="4.5" rx="2.2" fill="var(--ill-ink)" opacity="0.85"/>
        <rect x="32" y="21" width="26" height="3.5" rx="1.7" fill="var(--ill-line)"/>
      </g>
    </svg>`,

  "website-redesign": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-wr-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="204" rx="134" ry="16" fill="var(--ill-shadow)"/>
      <!-- Old Wireframe Window (Left Back) -->
      <g transform="translate(30,52) rotate(-5)">
        <rect x="0" y="0" width="144" height="114" rx="12" fill="var(--ill-surface-2)" stroke="var(--ill-line)" stroke-width="1.4" stroke-dasharray="5 3"/>
        <rect x="12" y="14" width="120" height="10" rx="4" fill="var(--ill-line)"/>
        <rect x="12" y="34" width="54" height="66" rx="6" fill="var(--ill-line)" opacity="0.65"/>
        <rect x="76" y="34" width="56" height="18" rx="4" fill="var(--ill-line)" opacity="0.65"/>
        <rect x="76" y="60" width="56" height="18" rx="4" fill="var(--ill-line)" opacity="0.5"/>
        <rect x="76" y="86" width="38" height="14" rx="4" fill="var(--ill-line)" opacity="0.5"/>
      </g>
      <!-- Modern Redesigned Window (Right Front) -->
      <g transform="translate(152,32)">
        <rect x="0" y="0" width="174" height="142" rx="16" fill="var(--ill-card)" stroke="url(#ill-wr-gold)" stroke-width="2"/>
        <path d="M0 16C0 7.16 7.16 0 16 0H158C166.84 0 174 7.16 174 16V26H0V16Z" fill="var(--ill-surface-2)"/>
        <circle cx="16" cy="13" r="3" fill="var(--ill-gold)"/>
        <circle cx="27" cy="13" r="3" fill="var(--ill-royal)"/>
        <!-- Dark/Light Theme Pill -->
        <rect x="122" y="6" width="38" height="14" rx="7" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1"/>
        <circle cx="151" cy="13" r="4.5" fill="url(#ill-wr-gold)"/>
        <!-- Upgraded Content -->
        <rect x="14" y="38" width="146" height="50" rx="10" fill="var(--ill-royal)" opacity="0.22" stroke="var(--ill-border)" stroke-width="1"/>
        <rect x="24" y="50" width="76" height="8" rx="4" fill="var(--ill-ink)"/>
        <rect x="24" y="64" width="54" height="13" rx="6.5" fill="url(#ill-wr-gold)"/>
        <rect x="14" y="98" width="68" height="30" rx="8" fill="var(--ill-surface-2)"/>
        <rect x="24" y="109" width="44" height="6" rx="3" fill="var(--ill-gold)"/>
        <rect x="92" y="98" width="68" height="30" rx="8" fill="var(--ill-surface-2)"/>
        <rect x="102" y="109" width="44" height="6" rx="3" fill="var(--ill-royal)"/>
      </g>
      <!-- Refresh / Upgrade Arrow Badge -->
      <g transform="translate(116,138)">
        <circle cx="24" cy="24" r="24" fill="var(--ill-card)" stroke="url(#ill-wr-gold)" stroke-width="2"/>
        <path d="M16 24A8 8 0 1 1 24 32" stroke="var(--ill-gold)" stroke-width="2.2" stroke-linecap="round"/>
        <polyline points="12,24 16,28 20,24" stroke="var(--ill-gold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,

  "pitch-decks": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-pd-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="204" rx="134" ry="16" fill="var(--ill-shadow)"/>
      <!-- Back Deck Slide -->
      <g transform="translate(76,22) rotate(7)">
        <rect x="0" y="0" width="212" height="128" rx="14" fill="var(--ill-surface-2)" stroke="var(--ill-border)" stroke-width="1.2"/>
      </g>
      <!-- Middle Deck Slide -->
      <g transform="translate(52,38) rotate(-5)">
        <rect x="0" y="0" width="212" height="128" rx="14" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.3"/>
      </g>
      <!-- Front Investor Slide -->
      <g transform="translate(62,48)">
        <rect x="0" y="0" width="236" height="140" rx="16" fill="var(--ill-card)" stroke="url(#ill-pd-gold)" stroke-width="2"/>
        <rect x="18" y="18" width="90" height="8" rx="4" fill="var(--ill-gold)"/>
        <rect x="18" y="32" width="128" height="5" rx="2.5" fill="var(--ill-line)"/>
        <!-- Rising Bar Chart -->
        <rect x="18" y="54" width="118" height="68" rx="10" fill="var(--ill-surface-2)"/>
        <rect x="30" y="96" width="16" height="18" rx="4" fill="var(--ill-line)"/>
        <rect x="54" y="84" width="16" height="30" rx="4" fill="var(--ill-royal)" opacity="0.76"/>
        <rect x="78" y="72" width="16" height="42" rx="4" fill="var(--ill-gold)" opacity="0.72"/>
        <rect x="102" y="60" width="16" height="54" rx="4" fill="url(#ill-pd-gold)"/>
        <!-- Donut Chart -->
        <rect x="148" y="54" width="70" height="68" rx="10" fill="var(--ill-surface-2)"/>
        <circle cx="183" cy="88" r="21" stroke="var(--ill-line)" stroke-width="8"/>
        <circle cx="183" cy="88" r="21" stroke="url(#ill-pd-gold)" stroke-width="8" stroke-dasharray="76 60" stroke-linecap="round"/>
        <circle cx="183" cy="88" r="21" stroke="var(--ill-royal)" stroke-width="8" stroke-dasharray="32 104" stroke-dashoffset="-80" stroke-linecap="round"/>
      </g>
      <!-- Deck Arrow Growth Pill -->
      <g transform="translate(248,16)">
        <rect x="0" y="0" width="84" height="32" rx="10" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.4"/>
        <text x="42" y="20" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="var(--ill-gold)">+240% ROI</text>
      </g>
    </svg>`,

  "hackathon-projects": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-hp-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="204" rx="134" ry="16" fill="var(--ill-shadow)"/>
      <!-- Connected Node Lines -->
      <g stroke="var(--ill-gold)" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.72">
        <line x1="78" y1="62" x2="132" y2="86"/>
        <line x1="286" y1="58" x2="228" y2="86"/>
        <line x1="274" y1="158" x2="228" y2="142"/>
      </g>
      <!-- Laptop Base & Screen -->
      <g transform="translate(76,46)">
        <rect x="18" y="0" width="172" height="114" rx="14" fill="var(--ill-card)" stroke="url(#ill-hp-gold)" stroke-width="2"/>
        <rect x="30" y="12" width="148" height="86" rx="8" fill="var(--ill-surface-2)"/>
        <!-- Code Syntax Lines -->
        <rect x="42" y="24" width="46" height="5" rx="2.5" fill="var(--ill-gold)"/>
        <rect x="94" y="24" width="38" height="5" rx="2.5" fill="var(--ill-royal)"/>
        <rect x="52" y="38" width="84" height="5" rx="2.5" fill="var(--ill-ink)" opacity="0.78"/>
        <rect x="52" y="52" width="64" height="5" rx="2.5" fill="var(--ill-gold)" opacity="0.78"/>
        <rect x="52" y="66" width="96" height="5" rx="2.5" fill="var(--ill-line)"/>
        <rect x="42" y="80" width="42" height="5" rx="2.5" fill="var(--ill-royal)"/>
        <!-- Laptop Deck -->
        <path d="M0 120H208L194 134H14L0 120Z" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.4"/>
      </g>
      <!-- Trophy Badge -->
      <g transform="translate(28,36)">
        <rect x="0" y="0" width="56" height="56" rx="16" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.6"/>
        <path d="M20 18H36V25C36 29.4 32.4 33 28 33C23.6 33 20 29.4 20 25V18Z" stroke="url(#ill-hp-gold)" stroke-width="2"/>
        <path d="M20 20H16C16 24 18 26 20 26M36 20H40C40 24 38 26 36 26" stroke="var(--ill-gold)" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="28" y1="33" x2="28" y2="39" stroke="var(--ill-gold)" stroke-width="2"/>
        <line x1="21" y1="39" x2="35" y2="39" stroke="var(--ill-gold)" stroke-width="2" stroke-linecap="round"/>
      </g>
      <!-- AI Node Hexagon -->
      <g transform="translate(274,30)">
        <polygon points="28,0 54,15 54,45 28,60 2,45 2,15" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.6"/>
        <text x="28" y="34" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="var(--ill-gold)">AI</text>
      </g>
      <!-- Live Deploy Pill -->
      <g transform="translate(242,146)">
        <rect x="0" y="0" width="90" height="34" rx="11" fill="var(--ill-card)" stroke="var(--ill-gold)" stroke-width="1.4"/>
        <circle cx="17" cy="17" r="5" fill="#22C55E"/>
        <text x="54" y="21" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="var(--ill-ink)">LIVE MVP</text>
      </g>
    </svg>`,

  "logo-design": `
    <svg class="svc-iso-svg" viewBox="0 0 360 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ill-ld-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--ill-gold)"/><stop offset="100%" stop-color="var(--ill-gold-deep)"/></linearGradient>
      </defs>
      <ellipse cx="180" cy="204" rx="128" ry="16" fill="var(--ill-shadow)"/>
      <!-- Drafting Canvas -->
      <g transform="translate(64,26)">
        <rect x="0" y="0" width="232" height="162" rx="18" fill="var(--ill-card)" stroke="var(--ill-border)" stroke-width="1.5"/>
        <!-- Subtle Construction Grid -->
        <g stroke="var(--ill-line)" stroke-width="1" opacity="0.55">
          <line x1="116" y1="14" x2="116" y2="148"/>
          <line x1="20" y1="81" x2="212" y2="81"/>
          <circle cx="116" cy="81" r="56" stroke-dasharray="4 4"/>
          <circle cx="116" cy="81" r="34"/>
        </g>
        <!-- Luxury Geometric Brand Mark -->
        <polygon points="116,32 158,81 116,130 74,81" fill="none" stroke="url(#ill-ld-gold)" stroke-width="3.2"/>
        <path d="M116 48L138 106H124L116 82L108 106H94L116 48Z" fill="url(#ill-ld-gold)"/>
        <!-- Bezier Control Handles -->
        <line x1="60" y1="32" x2="172" y2="32" stroke="var(--ill-royal)" stroke-width="1.4"/>
        <circle cx="60" cy="32" r="4.5" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.8"/>
        <circle cx="172" cy="32" r="4.5" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.8"/>
        <rect x="111.5" y="27.5" width="9" height="9" rx="2" fill="var(--ill-gold)"/>
      </g>
      <!-- Dark & Light Logo Variant Swatches -->
      <g transform="translate(22,126)">
        <rect x="0" y="0" width="54" height="54" rx="14" fill="#0B0A08" stroke="var(--ill-gold)" stroke-width="1.6"/>
        <polygon points="27,12 40,27 27,42 14,27" stroke="#F4D47C" stroke-width="2" fill="none"/>
        <circle cx="27" cy="27" r="4" fill="#F4D47C"/>
      </g>
      <g transform="translate(284,48)">
        <rect x="0" y="0" width="54" height="54" rx="14" fill="#FFFFFF" stroke="var(--ill-gold)" stroke-width="1.6"/>
        <polygon points="27,12 40,27 27,42 14,27" stroke="#B68618" stroke-width="2" fill="none"/>
        <circle cx="27" cy="27" r="4" fill="#B68618"/>
      </g>
      <!-- SVG / PNG Kit Pill -->
      <g transform="translate(262,158)">
        <rect x="0" y="0" width="76" height="30" rx="10" fill="var(--ill-card)" stroke="var(--ill-royal)" stroke-width="1.3"/>
        <text x="38" y="19" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="var(--ill-gold)">SVG • PNG</text>
      </g>
    </svg>`
};

function renderServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;

  grid.innerHTML = SERVICES.map((service, idx) => {
    const loc = (I18N[currentLang] && I18N[currentLang].services[service.id]) || null;
    const title = loc ? loc.title : service.title;
    const desc = loc ? loc.desc : service.description;
    const highlights = loc ? loc.highlights : service.highlights;
    const illustration = SERVICE_ILLUSTRATIONS[service.id] || "";
    return `
    <article class="service-card" style="--d: ${50 + idx * 55}ms">
      <div class="service-content">
        <div class="service-head-row">
          <div class="service-icon" aria-hidden="true">${ICONS[service.icon] || ICONS.sparkles}</div>
          <h3 class="service-title">${title}</h3>
        </div>
        <p class="service-desc">${desc}</p>
        <ul class="service-list">
          ${highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <div class="service-actions">
          <button type="button" class="service-link ripple-btn" data-service-select="${service.title}">
            <span>${t("exploreCategory")}</span>
            ${ICONS["arrow-right"]}
          </button>
        </div>
      </div>
      <div class="service-visual" aria-hidden="true">
        ${illustration}
      </div>
    </article>`;
  }).join("");

  bindClickRipples(grid);

  grid.querySelectorAll("[data-service-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const svcTitle = btn.getAttribute("data-service-select");
      switchView("contact");
      const select = document.getElementById("serviceSelect");
      if (select && svcTitle) {
        select.value = svcTitle;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
  });
}

/* ============================================================
   PORTFOLIO (Add / Delete Strictly Admin-Only)
   ============================================================ */
let activeCategory = "All";
let cloudProjects = [];
let cloudLoaded = false;
let cloudError = "";
let cloudUnsubscribe = null;

function loadUserProjects() {
  return cloudProjects;
}

function getAllPortfolioItems() {
  // Strictly sourced from Firebase Firestore "projects" collection (no localStorage or static data.js)
  return cloudProjects;
}

function initCloudPortfolio() {
  if (cloudUnsubscribe) return;
  try {
    cloudUnsubscribe = onSnapshot(
      projectsCol,
      (snapshot) => {
        const items = snapshot.docs
          .map(mapCloudProject)
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        cloudProjects = items;
        cloudLoaded = true;
        cloudError = "";
        console.info(`[Arivex Studio] Loaded ${items.length} project(s) from Firestore.`);
        renderFilterTabs();
        renderPortfolioContent();
        if (typeof renderHomeDoors === "function") renderHomeDoors();
        if (typeof refreshActiveDoorRoom === "function") refreshActiveDoorRoom();
      },
      (err) => {
        const code = err && err.code ? `[${err.code}] ` : "";
        const detail = `${code}${(err && err.message) || "Unable to load projects from Firebase."}`;
        cloudLoaded = true;
        cloudError = detail;
        console.error("[Arivex Studio] Firestore onSnapshot error:", err);
        renderPortfolioContent();
        alert(`Firebase Portfolio Error: ${detail}`);
      }
    );
  } catch (err) {
    const detail = (err && err.message) || "Failed to initialize Firestore listener.";
    cloudLoaded = true;
    cloudError = detail;
    console.error("[Arivex Studio] Firestore listener exception:", err);
    renderPortfolioContent();
    alert(`Firebase Portfolio Error: ${detail}`);
  }
}

function getMediaSrc(item) {
  if (item.mediaType === "session-video" && sessionMediaCache[item.id]) {
    return sessionMediaCache[item.id];
  }
  return item.image || item.mediaData || "";
}

function renderFilterTabs() {
  const tabsEl = document.getElementById("filterTabs");
  if (!tabsEl) return;

  const categories = getAllPortfolioCategories();
  if (!categories.includes(activeCategory)) activeCategory = "All";

  tabsEl.innerHTML = categories.map((category) => {
    const isActive = category === activeCategory;
    return `
      <button
        type="button"
        class="filter-tab${isActive ? " active" : ""}"
        role="tab"
        aria-selected="${isActive}"
        data-category="${category}"
      >${getCategoryLabel(category)}</button>`;
  }).join("");

  tabsEl.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => setActiveCategory(btn.getAttribute("data-category")));
  });
}

function setActiveCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-tab").forEach((btn) => {
    const isActive = btn.getAttribute("data-category") === category;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  renderPortfolioContent();
}

function renderPortfolioContent() {
  const container = document.getElementById("portfolioContent");
  if (!container) return;

  const allItems = getAllPortfolioItems();
  const filtered =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  if (!filtered.length) {
    let heading =
      activeCategory === "All"
        ? t("noProjectsAll")
        : `${t("noProjectsIn")} ${getCategoryLabel(activeCategory)}`;

    if (cloudError) {
      heading = `Firebase Error: ${cloudError}`;
    } else if (!cloudLoaded) {
      heading = currentLang === "ta" ? "திட்டங்கள் ஏற்றப்படுகின்றன..." : "Loading live projects...";
    }

    container.innerHTML = `
      <div class="portfolio-empty">
        <div class="empty-icon-wrap" aria-hidden="true">${ICONS.folder}</div>
        <h3 class="empty-title">${heading}</h3>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="portfolio-grid">
      ${filtered
        .map((item) => {
          const src = getMediaSrc(item);
          const isVideo = item.mediaType === "video" || item.mediaType === "session-video";
          const mediaHtml = src
            ? isVideo
              ? `<video src="${src}" muted playsinline loop preload="metadata"></video>`
              : `<img src="${src}" alt="${item.title}" loading="lazy" />`
            : `<div class="portfolio-media-placeholder">${getCategoryLabel(item.category)}</div>`;

          return `
          <article class="portfolio-card">
            <div class="portfolio-media">
              ${mediaHtml}
              <span class="demo-pill">${getCategoryLabel(item.category)}</span>
            </div>
            <div class="portfolio-body">
              <div class="portfolio-meta">
                <span class="portfolio-client">${item.client || "Arivex Studio"}</span>
                <span>${item.year || new Date().getFullYear()}</span>
              </div>
              <h3 class="portfolio-title">${item.title}</h3>
              <p class="portfolio-desc">${item.description}</p>
              <div class="portfolio-footer">
                <div class="portfolio-card-actions">
                  <button type="button" class="btn btn-gold btn-sm ripple-btn" data-project-id="${item.id}">
                    <span>${t("viewDetails")}</span>
                  </button>
                  ${
                    item.liveUrl
                      ? `<a href="${item.liveUrl}" class="btn btn-outline btn-sm ripple-btn" target="_blank" rel="noopener noreferrer">
                          <span>${t("openLink")}</span>
                          <span class="btn-icon" aria-hidden="true">${ICONS["arrow-up-right"]}</span>
                        </a>`
                      : ""
                  }
                </div>
              </div>
            </div>
          </article>`;
        })
        .join("")}
    </div>`;

  container.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = filtered.find((p) => p.id === btn.getAttribute("data-project-id"));
      if (item) openProjectModal(item);
    });
  });

  bindClickRipples(container);
}

/* ============================================================
   TEAM
   ============================================================ */
function renderTeam() {
  const grid = document.getElementById("teamGrid");
  if (!grid) return;

  grid.innerHTML = TEAM_MEMBERS.map((member, idx) => {
    const roleLabel = (I18N[currentLang] && I18N[currentLang].roles[member.role]) || member.role;
    const focusLabel = (I18N[currentLang] && I18N[currentLang].focuses[member.focus]) || member.focus;
    return `
    <article
      class="team-card"
      style="--d: ${60 + idx * 85}ms"
      role="button"
      tabindex="0"
      data-founder-idx="${idx}"
      aria-label="View details for ${member.name}"
    >
      <div class="team-card-inner">
        <div class="team-crest" aria-hidden="true">
          <span class="team-monogram">${member.monogram}</span>
          <span class="team-crest-icon">${ICONS[member.icon] || ICONS.sparkles}</span>
        </div>
        <h3 class="team-name">${member.name}</h3>
        <span class="founder-pill">${t("founderBadge")}</span>
        <span class="team-role-pill">${roleLabel}</span>
        <div class="team-divider" aria-hidden="true"></div>
        <p class="team-focus">${focusLabel}</p>
      </div>
    </article>`;
  }).join("");

  grid.querySelectorAll("[data-founder-idx]").forEach((card) => {
    const open = () => {
      const member = TEAM_MEMBERS[Number(card.getAttribute("data-founder-idx"))];
      if (member) openFounderModal(member);
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function openFounderModal(member) {
  const modal = document.getElementById("founderModal");
  if (!modal || !member) return;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("founderModalMonogram", member.monogram || "");
  setText("founderModalBadge", member.badge || "Co-Founder");
  setText("founderModalName", member.name || "");
  setText("founderModalRole", `${member.badge || "Co-Founder"} — ${member.role || ""}`);
  setText("founderModalBio", member.bio || member.focus || "");

  const iconEl = document.getElementById("founderModalIcon");
  if (iconEl) iconEl.innerHTML = ICONS[member.icon] || ICONS.sparkles;

  const expEl = document.getElementById("founderModalExpertise");
  if (expEl) {
    const items = Array.isArray(member.expertise) ? member.expertise : [];
    expEl.innerHTML = items.map((tag) => `<span class="founder-exp-chip">${tag}</span>`).join("");
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeFounderModal() {
  const modal = document.getElementById("founderModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

/* ============================================================
   CANVAS 1: HOME — WebGL 3D Golden & Platinum Liquid Light Waves
   (Interactive Mouse & Touch-Drag Bending + Champagne Refraction Glow)
   With silky Canvas 2D fallback if WebGL is unavailable.
   ============================================================ */
function initHomeLiquidShader() {
  const canvas = document.getElementById("homeLiquidCanvas");
  if (!canvas) return;

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

  // Smooth interactive pointer state (mouse + touch drag)
  let targetX = 0.52;
  let targetY = 0.5;
  let smoothX = 0.52;
  let smoothY = 0.5;
  let targetPresence = 0.0;
  let smoothPresence = 0.0;
  let velocity = 0.0;
  let lastRawX = 0.52;
  let lastRawY = 0.5;

  const updatePointer = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const nx = (clientX - rect.left) / (rect.width || 1);
    const ny = 1.0 - (clientY - rect.top) / (rect.height || 1);
    const moveDist = Math.hypot(nx - lastRawX, ny - lastRawY);
    lastRawX = nx;
    lastRawY = ny;
    targetX = Math.max(0, Math.min(1, nx));
    targetY = Math.max(0, Math.min(1, ny));
    targetPresence = 1.0;
    velocity = Math.min(1.6, velocity + moveDist * 14.0);
  };

  window.addEventListener("mousemove", (e) => {
    if (activeView !== "home") return;
    updatePointer(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (activeView !== "home" || !e.touches.length) return;
    updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  window.addEventListener("touchstart", (e) => {
    if (activeView !== "home" || !e.touches.length) return;
    updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    targetPresence = 0.0;
  });

  // Try WebGL first for true silky 3D liquid metallic shading
  const gl = canvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "high-performance" })
          || canvas.getContext("experimental-webgl", { alpha: false, antialias: true });

  if (gl) {
    const vertexSrc = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragmentSrc = `
      precision highp float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_presence;
      uniform float u_energy;

      // Soft value noise for seamless silky warping
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float val = 0.0;
        float amp = 0.52;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          val += amp * noise(p);
          p = rot * p * 1.92 + vec2(1.7, 9.2);
          amp *= 0.48;
        }
        return val;
      }

      // Evaluates one translucent silky 3D liquid ribbon with specular ridge
      vec2 ribbon(vec2 p, float baseOffset, float freq, float speed, float width, float phase) {
        float t = u_time * speed;
        float warp = fbm(vec2(p.x * 0.72 + t * 0.16, p.y * 0.55 - t * 0.12 + phase));
        float wave =
          sin(p.x * freq + t + warp * 2.4 + phase) * 0.24 +
          cos(p.x * (freq * 0.55) - t * 0.72 + warp * 1.6) * 0.14;
        float dist = abs((p.y - baseOffset) - wave);

        // Soft volumetric body + ultra-crisp liquid specular crest
        float body = exp(-pow(dist / width, 1.65));
        float crest = exp(-pow(dist / (width * 0.22), 2.0));
        return vec2(body, crest);
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        float aspect = u_res.x / max(u_res.y, 1.0);
        vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
        vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);

        // Cursor-reactive bending & liquid ripple distortion
        vec2 delta = p - m;
        float mDist = length(delta);
        float influence = exp(-mDist * mDist * 5.2) * u_presence;
        float ripple = sin(mDist * 18.0 - u_time * 4.4) * exp(-mDist * 3.8) * (0.018 + u_energy * 0.036) * u_presence;
        vec2 bendDir = normalize(delta + vec2(0.0001));
        vec2 distorted = p - bendDir * (influence * 0.11) + bendDir * ripple;

        // Slight diagonal luxury composition angle
        float ang = -0.34;
        float ca = cos(ang);
        float sa = sin(ang);
        vec2 q = mat2(ca, -sa, sa, ca) * distorted;

        // Deep obsidian studio backdrop
        vec3 col = vec3(0.012, 0.012, 0.016);

        // Soft ambient champagne & platinum depth pool
        col += vec3(0.045, 0.036, 0.018) * exp(-length(p * vec2(0.85, 1.15)) * 1.45);
        col += vec3(0.022, 0.025, 0.034) * exp(-length(p - vec2(-0.35, 0.25)) * 1.6);

        // Luxury Gold & Liquid Platinum palette
        vec3 goldRich = vec3(0.84, 0.66, 0.22);
        vec3 goldChampagne = vec3(1.0, 0.90, 0.62);
        vec3 goldDeep = vec3(0.54, 0.36, 0.09);
        vec3 platMid = vec3(0.68, 0.72, 0.80);
        vec3 platBright = vec3(0.95, 0.96, 1.0);

        // Flowing translucent 3D liquid waves
        vec2 r1 = ribbon(q, -0.22, 2.15, 0.38, 0.19, 0.2);
        vec2 r2 = ribbon(q,  0.04, 1.85, -0.31, 0.15, 1.8);
        vec2 r3 = ribbon(q,  0.24, 2.45, 0.27, 0.18, 3.6);
        vec2 r4 = ribbon(q, -0.06, 2.85, 0.44, 0.11, 5.1);
        vec2 r5 = ribbon(q,  0.14, 1.60, -0.24, 0.22, 7.0);

        // Layer Golden silk waves
        col += mix(goldDeep, goldRich, r1.x) * r1.x * 0.52;
        col += goldChampagne * r1.y * 0.72;

        // Layer Liquid Platinum counter wave
        col += platMid * r2.x * 0.36;
        col += platBright * r2.y * 0.58;

        // Layer Champagne Gold upper sweep
        col += mix(goldRich, goldChampagne, r3.x) * r3.x * 0.42;
        col += goldChampagne * r3.y * 0.62;

        // Crisp slender silk glint filament
        col += mix(platBright, goldChampagne, 0.55) * r4.x * 0.28;
        col += vec3(1.0, 0.96, 0.85) * r4.y * 0.68;

        // Broad atmospheric platinum sheen wave
        col += platMid * r5.x * 0.19;
        col += goldRich * r5.y * 0.34;

        // Soft Champagne Gold refraction glow illuminating around the cursor
        float refHalo = exp(-mDist * mDist * 8.5) * u_presence;
        float refCore = exp(-mDist * mDist * 28.0) * u_presence;
        col += goldRich * refHalo * (0.34 + u_energy * 0.22);
        col += goldChampagne * refCore * 0.28;

        // Subtle cinematic vignette & ACES-style soft tone curve so highlights gleam silky
        col *= 1.0 - smoothstep(0.45, 1.25, length(p * vec2(0.75, 1.05))) * 0.58;
        col = col / (col + vec3(0.88));
        col = pow(max(col, vec3(0.0)), vec3(0.95));

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vertexSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentSrc);

    if (vs && fs) {
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);

      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        );
        const posLoc = gl.getAttribLocation(prog, "a_pos");
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(prog, "u_res");
        const uTime = gl.getUniformLocation(prog, "u_time");
        const uMouse = gl.getUniformLocation(prog, "u_mouse");
        const uPresence = gl.getUniformLocation(prog, "u_presence");
        const uEnergy = gl.getUniformLocation(prog, "u_energy");

        const resize = () => {
          dpr = Math.min(window.devicePixelRatio || 1, 1.75);
          w = window.innerWidth;
          h = window.innerHeight;
          canvas.width = Math.max(1, Math.floor(w * dpr));
          canvas.height = Math.max(1, Math.floor(h * dpr));
          gl.viewport(0, 0, canvas.width, canvas.height);
        };
        resize();
        window.addEventListener("resize", resize);

        const start = performance.now();
        const render = (now) => {
          if (activeView === "home") {
            smoothX += (targetX - smoothX) * 0.08;
            smoothY += (targetY - smoothY) * 0.08;
            smoothPresence += (targetPresence - smoothPresence) * 0.06;
            velocity *= 0.92;

            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, (now - start) * 0.001);
            gl.uniform2f(uMouse, smoothX, smoothY);
            gl.uniform1f(uPresence, smoothPresence);
            gl.uniform1f(uEnergy, velocity);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
          }
          requestAnimationFrame(render);
        };
        requestAnimationFrame(render);
        return;
      }
    }
  }

  // Graceful Canvas 2D fallback (zero dots or spider-web lines)
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let t = 0;

  const resize2d = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize2d();
  window.addEventListener("resize", resize2d);

  const ribbons2d = [
    { y: 0.36, amp: 65, freq: 1.8, speed: 0.75, width: 120, color: ["rgba(212,175,55,0)", "rgba(248,218,124,0.42)", "rgba(212,175,55,0)"] },
    { y: 0.52, amp: 78, freq: 1.5, speed: -0.62, width: 140, color: ["rgba(220,226,238,0)", "rgba(235,240,248,0.28)", "rgba(220,226,238,0)"] },
    { y: 0.66, amp: 58, freq: 2.1, speed: 0.52, width: 100, color: ["rgba(180,126,28,0)", "rgba(255,232,164,0.34)", "rgba(180,126,28,0)"] }
  ];

  const render2d = () => {
    if (activeView === "home") {
      t += 0.012;
      smoothX += (targetX - smoothX) * 0.08;
      smoothY += (targetY - smoothY) * 0.08;
      smoothPresence += (targetPresence - smoothPresence) * 0.06;

      ctx.fillStyle = "#040406";
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.filter = "blur(32px)";
      for (const rb of ribbons2d) {
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, rb.color[0]);
        grad.addColorStop(0.5, rb.color[1]);
        grad.addColorStop(1, rb.color[2]);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 28) {
          const u = x / (w || 1);
          const md = Math.abs(u - smoothX);
          const pull = Math.exp(-md * md * 12) * ((0.5 - smoothY) * 90) * smoothPresence;
          const y = h * rb.y + Math.sin(u * Math.PI * rb.freq + t * rb.speed) * rb.amp + pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = rb.width;
        ctx.stroke();
      }
      ctx.restore();

      if (smoothPresence > 0.02) {
        const gx = smoothX * w;
        const gy = (1 - smoothY) * h;
        const halo = ctx.createRadialGradient(gx, gy, 8, gx, gy, 280);
        halo.addColorStop(0, `rgba(255,232,158,${0.2 * smoothPresence})`);
        halo.addColorStop(1, "transparent");
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);
      }
    }
    requestAnimationFrame(render2d);
  };
  requestAnimationFrame(render2d);
}

/* ============================================================
   CANVAS 2: PORTFOLIO — Floating Golden Stardust
   ============================================================ */
function initPortfolioCanvas() {
  const canvas = document.getElementById("portfolioCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1, t = 0;
  const motes = [];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = rect.width || window.innerWidth;
    h = rect.height || window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 36; i++) {
    motes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.12 - Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.22 + Math.random() * 0.45
    });
  }

  const render = () => {
    if (activeView === "portfolio") {
      t += 0.015;
      ctx.clearRect(0, 0, w, h);

      const pool = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.48, Math.max(w, h) * 0.48);
      pool.addColorStop(0, "rgba(212, 175, 55, 0.11)");
      pool.addColorStop(0.55, "rgba(212, 175, 55, 0.03)");
      pool.addColorStop(1, "transparent");
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, w, h);

      for (const m of motes) {
        m.x += m.vx + Math.sin(t + m.phase) * 0.08;
        m.y += m.vy;
        if (m.y < -20) { m.y = h + 20; m.x = Math.random() * w; }
        if (m.x < -20) m.x = w + 20;
        if (m.x > w + 20) m.x = -20;

        const a = m.alpha * (0.65 + 0.35 * Math.sin(t * 2 + m.phase));
        const glow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 5);
        glow.addColorStop(0, `rgba(255, 240, 194, ${a})`);
        glow.addColorStop(0.4, `rgba(212, 175, 55, ${a * 0.42})`);
        glow.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 0.65, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 248, 224, ${Math.min(0.95, a * 1.4)})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
}

/* ============================================================
   CANVAS 3: CONTACT — Rotating Gold & Electric-Blue Geometric Rings
   ============================================================ */
function initContactCanvas() {
  const canvas = document.getElementById("contactCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1, t = 0;
  const specks = [];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = rect.width || window.innerWidth;
    h = rect.height || window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 36; i++) {
    specks.push({
      x: Math.random() * 500,
      y: Math.random() * 900,
      r: 0.9 + Math.random() * 2,
      vy: 0.2 + Math.random() * 0.4,
      color: i % 2 === 0 ? "rgba(255, 232, 152," : "rgba(56, 189, 248,"
    });
  }

  const drawRing = (radius, angle, dash, color, width, glow) => {
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.shadowBlur = glow;
    ctx.shadowColor = color;
    ctx.stroke();
    ctx.restore();
  };

  const render = () => {
    if (activeView === "contact") {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      const minDim = Math.min(w, h);
      drawRing(minDim * 0.42, t, [24, 18], "rgba(245, 208, 92, 0.36)", 1.5, 16);
      drawRing(minDim * 0.54, -t * 0.85, [50, 22, 8, 22], "rgba(56, 189, 248, 0.32)", 1.4, 18);
      drawRing(minDim * 0.66, t * 0.5, [10, 20], "rgba(212, 175, 55, 0.22)", 1.2, 12);

      for (const s of specks) {
        s.y -= s.vy;
        if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
        const alpha = 0.25 + 0.3 * Math.sin(t * 4 + s.x);
        ctx.beginPath();
        ctx.arc(s.x % w, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${alpha.toFixed(2)})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
}

/* ============================================================
   PROJECT PREVIEW MODAL
   ============================================================ */
function openProjectModal(item) {
  const modal = document.getElementById("demoModal");
  if (!modal) return;
  const src = getMediaSrc(item);
  const isVideo = item.mediaType === "video" || item.mediaType === "session-video";
  const visualEl = document.getElementById("modalVisual");
  if (src) {
    visualEl.hidden = false;
    visualEl.innerHTML = isVideo
      ? `<video src="${src}" controls playsinline></video>`
      : `<img src="${src}" alt="${item.title}" />`;
  } else {
    visualEl.hidden = true;
    visualEl.innerHTML = "";
  }
  document.getElementById("modalTag").textContent = getCategoryLabel(item.category);
  document.getElementById("modalYear").textContent = item.year || "";
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalClient").textContent = item.client || "Arivex Studio";
  document.getElementById("modalOverview").textContent = item.overview || item.description;

  const hasDetails = (item.deliverables && item.deliverables.length) || (item.tools && item.tools.length);
  const gridEl = modal.querySelector(".modal-details-grid");
  if (gridEl) gridEl.hidden = !hasDetails;
  document.getElementById("modalDeliverables").innerHTML = (item.deliverables || []).map((d) => `<li>${d}</li>`).join("");
  document.getElementById("modalTools").innerHTML = (item.tools || []).map((tItem) => `<span class="modal-tool-pill">${tItem}</span>`).join("");

  const liveBtn = document.getElementById("modalLiveBtn");
  if (item.liveUrl) {
    liveBtn.hidden = false;
    liveBtn.setAttribute("href", item.liveUrl);
  } else {
    liveBtn.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  const modal = document.getElementById("demoModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function initModalEvents() {
  document.getElementById("modalClose")?.addEventListener("click", closeProjectModal);
  document.getElementById("modalBackdrop")?.addEventListener("click", closeProjectModal);
  document.getElementById("founderModalClose")?.addEventListener("click", closeFounderModal);
  document.getElementById("founderModalBackdrop")?.addEventListener("click", closeFounderModal);
  document.getElementById("modalInquireBtn")?.addEventListener("click", () => {
    closeProjectModal();
    switchView("contact");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeFounderModal();
      closeDoorRoom();
    }
  });
}

/* ============================================================
   INQUIRY FORM — Zero-Backend Web3Forms Email Notification
   ============================================================ */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const submitBtn = document.getElementById("inquirySubmitBtn");
  if (!form) return;

  const getFields = () => ({
    name: document.getElementById("clientName").value.trim(),
    email: document.getElementById("clientEmail").value.trim(),
    service: document.getElementById("serviceSelect").value,
    details: document.getElementById("projectDetails").value.trim()
  });

  const validate = ({ name, email, service, details }) => {
    let valid = true;
    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
      if (msg) valid = false;
    };
    setErr("nameError", name.length < 2 ? "Enter your name." : "");
    setErr("emailError", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email." : "");
    setErr("serviceError", !service ? "Select a service." : "");
    setErr("detailsError", details.length < 8 ? "Add a short description." : "");
    return valid;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = getFields();
    feedback.classList.remove("error", "success");

    if (!validate(data)) {
      feedback.classList.add("error");
      feedback.textContent = "Please complete the highlighted fields.";
      return;
    }

    // Silently store inquiry copy in localStorage for Founder Portal inbox
    addInquiryToInbox(data);

    const btnTextSpan = submitBtn?.querySelector("span[data-i18n]");
    if (submitBtn) submitBtn.disabled = true;
    if (btnTextSpan) btnTextSpan.textContent = t("sendingInquiry");
    feedback.textContent = "";

    let succeeded = false;

    try {
      const formData = new FormData();
      formData.append("access_key", "e8fb0c27-28c3-4a54-b567-20b9d70f6bd3".trim());
      formData.append("subject", "New Client Inquiry — Arivex Studio");
      formData.append("from_name", "Arivex Studio Website");
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("service", data.service);
      formData.append("message", data.details);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        succeeded = true;
        feedback.classList.add("success");
        feedback.textContent = t("inquirySuccess");
        showInquiryToast(t("inquirySuccess"), false);
        form.reset();

        if (btnTextSpan) btnTextSpan.textContent = t("inquirySentBtn");
        setTimeout(() => {
          if (btnTextSpan) btnTextSpan.textContent = t("sendInquiry");
          if (submitBtn) submitBtn.disabled = false;
        }, 3200);
      } else {
        const errMsg = result.message || t("inquiryError");
        feedback.classList.add("error");
        feedback.textContent = errMsg;
        showInquiryToast(errMsg, true);
      }
    } catch (err) {
      const errMsg = (err && err.message) ? `${t("inquiryError")} (${err.message})` : t("inquiryError");
      feedback.classList.add("error");
      feedback.textContent = errMsg;
      showInquiryToast(errMsg, true);
    } finally {
      if (!succeeded) {
        if (submitBtn) submitBtn.disabled = false;
        if (btnTextSpan) btnTextSpan.textContent = t("sendInquiry");
      }
    }
  });
}

function initBackToAdminPill() {
  const btn = document.getElementById("backToAdminBtn");
  if (!btn) return;
  const sync = () => {
    let active = false;
    try { active = sessionStorage.getItem("arivex_admin_active") === "true"; } catch { /* ignore */ }
    btn.hidden = !active;
  };
  sync();
  window.addEventListener("pageshow", sync);
}

/* ============================================================
   HOME-ONLY INTRO: SINGLE 'A' -> 28 SWARMING CURSOR ARROWS
   -> LIVE WIREFRAME PRINTING -> AMBIENT FLOATING ARROWS
   (Leaves .hero-3d-title animation & all other tabs untouched)
   ============================================================ */
function initHomeCursorIntro() {
  const home = document.getElementById("home");
  const canvas = document.getElementById("homeCursorCanvas");
  if (!home || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finishImmediately = () => {
    home.classList.remove("is-intro-playing", "is-intro-printing", "is-intro-dissolve", "is-intro-reveal-sub", "is-intro-reveal-cta");
  };

  if (prefersReduced) {
    finishImmediately();
    return;
  }

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = home.clientWidth || window.innerWidth;
    h = home.clientHeight || window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  // Build blueprint wireframe rectangles dynamically around current viewport
  const buildBlueprints = () => {
    const cx = w * 0.5;
    const cy = h * 0.52;
    const isMobile = w < 720;
    const titleW = Math.min(w * (isMobile ? 0.88 : 0.7), 920);
    const titleH = isMobile ? 88 : 138;
    const subW = Math.min(w * 0.62, 420);
    const btnW = 216;
    const btnH = 54;

    const boxes = [
      // Outer editorial viewport frame (cyan)
      { x: 24, y: 86, w: w - 48, h: h - (isMobile ? 168 : 114), color: "cyan", delay: 0.0, dur: 0.72, tag: "VIEWPORT.GRID" },
      // Hero title wireframe box (gold)
      { x: cx - titleW / 2, y: cy - titleH * 0.82, w: titleW, h: titleH, color: "gold", delay: 0.14, dur: 0.68, tag: "HERO.TITLE" },
      // Subtitle divider wireframe (cyan)
      { x: cx - subW / 2, y: cy + titleH * 0.28, w: subW, h: 30, color: "cyan", delay: 0.34, dur: 0.52, tag: "META.BADGE" },
      // CTA button pill wireframe (gold)
      { x: cx - btnW / 2, y: cy + titleH * 0.62, w: btnW, h: btnH, color: "gold", delay: 0.5, dur: 0.52, tag: "ACTION.CTA" }
    ];

    if (!isMobile) {
      boxes.push(
        { x: 54, y: 128, w: Math.min(180, w * 0.16), h: 108, color: "cyan", delay: 0.22, dur: 0.58, tag: "MODULE.01" },
        { x: w - Math.min(234, w * 0.16 + 54), y: 128, w: Math.min(180, w * 0.16), h: 108, color: "gold", delay: 0.26, dur: 0.58, tag: "MODULE.02" },
        { x: 54, y: h - 168, w: Math.min(200, w * 0.17), h: 96, color: "gold", delay: 0.42, dur: 0.56, tag: "AI.AGENTS" },
        { x: w - Math.min(254, w * 0.17 + 54), y: h - 168, w: Math.min(200, w * 0.17), h: 96, color: "cyan", delay: 0.46, dur: 0.56, tag: "RENDER.FX" }
      );
    }
    return boxes;
  };

  let blueprints = buildBlueprints();
  window.addEventListener("resize", () => { blueprints = buildBlueprints(); });

  // Exact point along rectangle perimeter (0..1)
  const rectPoint = (box, p) => {
    const t = Math.max(0, Math.min(1, p));
    const perim = 2 * (box.w + box.h);
    let d = t * perim;
    if (d <= box.w) return { x: box.x + d, y: box.y };
    d -= box.w;
    if (d <= box.h) return { x: box.x + box.w, y: box.y + d };
    d -= box.h;
    if (d <= box.w) return { x: box.x + box.w - d, y: box.y + box.h };
    d -= box.w;
    return { x: box.x, y: box.y + box.h - d };
  };

  // Spawn 28 sleek white/gold cursor arrows from outer edges
  const CURSOR_COUNT = 28;
  const cursors = Array.from({ length: CURSOR_COUNT }, (_, i) => {
    const edge = i % 4;
    let sx = 0, sy = 0;
    if (edge === 0) { sx = Math.random() * w; sy = -40; }
    else if (edge === 1) { sx = w + 40; sy = Math.random() * h; }
    else if (edge === 2) { sx = Math.random() * w; sy = h + 40; }
    else { sx = -40; sy = Math.random() * h; }

    return {
      x: sx,
      y: sy,
      angle: Math.random() * Math.PI * 2,
      radius: 76 + (i % 5) * 28 + Math.random() * 18,
      speed: (i % 2 === 0 ? 1 : -1) * (2.1 + Math.random() * 1.9),
      phase: (Math.PI * 2 * i) / CURSOR_COUNT,
      isGold: i % 3 === 0,
      scale: 0.78 + Math.random() * 0.42,
      boxIdx: i % blueprints.length,
      trail: [],
      // Ambient gentle drift vector (used after intro completes)
      ax: Math.random() * w,
      ay: Math.random() * h,
      avx: (Math.random() - 0.5) * 0.42,
      avy: (Math.random() - 0.5) * 0.34,
      arot: -0.25 + (Math.random() - 0.5) * 0.4,
      ambient: i < 16
    };
  });

  // Draw authentic sleek mouse cursor arrow silhouette
  const drawCursorArrow = (x, y, rot, scale, isGold, alpha) => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 18);
    ctx.lineTo(4.6, 13.8);
    ctx.lineTo(8.2, 20.6);
    ctx.lineTo(10.8, 19.2);
    ctx.lineTo(7.2, 12.6);
    ctx.lineTo(13, 12.6);
    ctx.closePath();

    if (isGold) {
      ctx.fillStyle = isLight ? "#C99A24" : "#F6DC8E";
      ctx.strokeStyle = isLight ? "#5B3E05" : "#2D2106";
      ctx.shadowColor = "rgba(244, 212, 124, 0.7)";
    } else {
      ctx.fillStyle = isLight ? "#1F2937" : "#FFFFFF";
      ctx.strokeStyle = isLight ? "#FFFFFF" : "rgba(56, 189, 248, 0.65)";
      ctx.shadowColor = isLight ? "rgba(17, 24, 39, 0.25)" : "rgba(255, 255, 255, 0.65)";
    }
    ctx.shadowBlur = alpha > 0.35 ? 10 : 4;
    ctx.lineWidth = 1.1;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  // Draw progressive glowing wireframe blueprint box
  const drawBlueprintBox = (box, progress, fadeOutAlpha) => {
    if (progress <= 0 || fadeOutAlpha <= 0) return;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const strokeMain =
      box.color === "gold"
        ? (isLight ? "rgba(182, 134, 24, " : "rgba(244, 212, 124, ")
        : (isLight ? "rgba(2, 132, 199, " : "rgba(56, 189, 248, ");

    const perim = 2 * (box.w + box.h);
    const drawn = progress * perim;

    ctx.save();
    ctx.strokeStyle = `${strokeMain}${0.82 * fadeOutAlpha})`;
    ctx.lineWidth = 1.35;
    ctx.shadowBlur = 12;
    ctx.shadowColor = `${strokeMain}${0.55 * fadeOutAlpha})`;

    ctx.beginPath();
    ctx.moveTo(box.x, box.y);
    let rem = drawn;
    const segTop = Math.min(rem, box.w);
    ctx.lineTo(box.x + segTop, box.y);
    rem -= segTop;
    if (rem > 0) {
      const segRight = Math.min(rem, box.h);
      ctx.lineTo(box.x + box.w, box.y + segRight);
      rem -= segRight;
    }
    if (rem > 0) {
      const segBot = Math.min(rem, box.w);
      ctx.lineTo(box.x + box.w - segBot, box.y + box.h);
      rem -= segBot;
    }
    if (rem > 0) {
      const segLeft = Math.min(rem, box.h);
      ctx.lineTo(box.x, box.y + box.h - segLeft);
    }
    ctx.stroke();

    // Subtle interior dashed cross-guide & corner reticles once > 35% printed
    if (progress > 0.35) {
      const gAlpha = Math.min(1, (progress - 0.35) / 0.4) * fadeOutAlpha;
      ctx.shadowBlur = 0;
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = `${strokeMain}${0.26 * gAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(box.x + box.w * 0.5, box.y);
      ctx.lineTo(box.x + box.w * 0.5, box.y + box.h);
      ctx.stroke();
      ctx.setLineDash([]);

      // Corner ticks
      const tk = 10;
      ctx.strokeStyle = `${strokeMain}${0.95 * gAlpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(box.x, box.y + tk); ctx.lineTo(box.x, box.y); ctx.lineTo(box.x + tk, box.y);
      ctx.moveTo(box.x + box.w - tk, box.y); ctx.lineTo(box.x + box.w, box.y); ctx.lineTo(box.x + box.w, box.y + tk);
      ctx.moveTo(box.x, box.y + box.h - tk); ctx.lineTo(box.x, box.y + box.h); ctx.lineTo(box.x + tk, box.y + box.h);
      ctx.moveTo(box.x + box.w - tk, box.y + box.h); ctx.lineTo(box.x + box.w, box.y + box.h); ctx.lineTo(box.x + box.w, box.y + box.h - tk);
      ctx.stroke();

      // Tiny technical blueprint tag
      if (box.tag) {
        ctx.font = "600 10px Sora, sans-serif";
        ctx.fillStyle = `${strokeMain}${0.8 * gAlpha})`;
        ctx.fillText(box.tag, box.x + 8, box.y - 6);
      }
    }

    ctx.restore();
  };

  const SWARM_END = 1.25;      // 1.25s swarming around 'A'
  const PRINT_END = 2.75;      // 1.5s wireframe printing & hero reveal
  const FADE_END = 3.55;       // 0.8s smooth transition to ambient drift
  let startTime = performance.now();
  let phasePrinting = false;
  let phaseDissolved = false;
  let phaseSub = false;
  let phaseCta = false;
  let phaseDone = false;

  const tick = (now) => {
    const elapsed = (now - startTime) / 1000;

    // Only draw when Home tab is active so other tabs stay 100% clean
    if (activeView !== "home") {
      if (!phaseDone && elapsed > 0.3) {
        finishImmediately();
        phaseDone = true;
      }
      ctx.clearRect(0, 0, w, h);
      requestAnimationFrame(tick);
      return;
    }

    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5 + 32;

    if (!phaseDone) {
      // Phase 1: Swarming & orbiting around glowing gold 'A'
      if (elapsed < SWARM_END) {
        cursors.forEach((c) => {
          const ang = c.phase + elapsed * c.speed * 1.6;
          const pull = Math.min(1, elapsed / 0.55);
          const rr = c.radius * (1 - 0.14 * Math.sin(elapsed * 5 + c.phase));
          const tx = cx + Math.cos(ang) * rr;
          const ty = cy + Math.sin(ang) * (rr * 0.62);
          c.x += (tx - c.x) * (0.09 + pull * 0.14);
          c.y += (ty - c.y) * (0.09 + pull * 0.14);
          c.angle = ang + Math.PI * 0.5;

          c.trail.push({ x: c.x, y: c.y });
          if (c.trail.length > 7) c.trail.shift();

          if (c.trail.length > 1) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(c.trail[0].x, c.trail[0].y);
            c.trail.forEach((pt) => ctx.lineTo(pt.x, pt.y));
            ctx.strokeStyle = c.isGold ? "rgba(244,212,124,0.34)" : "rgba(56,189,248,0.28)";
            ctx.lineWidth = 1.4;
            ctx.stroke();
            ctx.restore();
          }
          drawCursorArrow(c.x, c.y, c.angle, c.scale, c.isGold, 0.94);
        });
      }
      // Phase 2: Live wireframe printing & staggered dissolve of 'A' into ARIVEX STUDIO hero
      else if (elapsed < FADE_END) {
        const pt = elapsed - SWARM_END;
        if (!phasePrinting) {
          phasePrinting = true;
          home.classList.add("is-intro-printing");
        }
        if (!phaseDissolved && pt > 0.25) {
          phaseDissolved = true;
          home.classList.add("is-intro-dissolve");
        }
        if (!phaseSub && pt > 0.55) {
          phaseSub = true;
          home.classList.add("is-intro-reveal-sub");
        }
        if (!phaseCta && pt > 0.85) {
          phaseCta = true;
          home.classList.add("is-intro-reveal-cta");
        }

        const wireAlpha = elapsed < PRINT_END ? 1 : Math.max(0, 1 - (elapsed - PRINT_END) / (FADE_END - PRINT_END));
        blueprints.forEach((box) => {
          const p = Math.max(0, Math.min(1, (pt - box.delay) / box.dur));
          drawBlueprintBox(box, p, wireAlpha);
        });

        cursors.forEach((c, idx) => {
          const box = blueprints[c.boxIdx % blueprints.length];
          const p = Math.max(0, Math.min(1, (pt - box.delay) / box.dur));
          const offsetP = (p + (idx % 4) * 0.015) % 1;
          const target = rectPoint(box, p >= 1 ? 1 - ((idx * 0.13) % 0.85) : offsetP);
          const dx = target.x - c.x;
          const dy = target.y - c.y;
          c.x += dx * 0.22;
          c.y += dy * 0.22;
          c.angle = Math.atan2(dy, dx) + Math.PI * 0.5;
          drawCursorArrow(c.x, c.y, c.angle, c.scale * 0.96, c.isGold, 0.92 * wireAlpha + 0.14 * (1 - wireAlpha));
        });

        // Subtle background overlay release right at start of fade
        if (elapsed >= PRINT_END - 0.15) {
          home.classList.remove("is-intro-playing");
        }
      } else {
        phaseDone = true;
        finishImmediately();
      }
    } else {
      // Phase 3: Subtle ambient cursor arrows gently drifting in Home background ONLY
      cursors.forEach((c) => {
        if (!c.ambient) return;
        c.ax += c.avx;
        c.ay += c.avy;
        if (c.ax < -30) c.ax = w + 25;
        if (c.ax > w + 30) c.ax = -25;
        if (c.ay < -30) c.ay = h + 25;
        if (c.ay > h + 30) c.ay = -25;

        const driftY = Math.sin(now * 0.0008 + c.phase) * 8;
        drawCursorArrow(c.ax, c.ay + driftY, c.arot, c.scale * 0.86, c.isGold, 0.24);
      });
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}
/* ============================================================
   3D "MAGIC HAPPENS BEHIND THE DOORS" SHOWCASE (Home Page)
   ============================================================ */
const CORE_DOORS = [
  {
    id: "web-app",
    title: "Web & App Development",
    categories: ["Web & App Development", "Landing Pages", "Website Redesign", "Websites & Apps"],
    bookService: "Web & App Development",
    icon: "code-globe",
    top: "#2563eb",
    bot: "#0f172a",
    glow: "rgba(59, 130, 246, 0.55)",
    desc: "Bespoke websites, dashboards, high-converting landing pages, and iOS/Android mobile apps built for speed and clarity.",
    highlights: ["Custom Web Applications", "Mobile App iOS & Android", "UI/UX & Landing Pages", "API & Cloud Setup"]
  },
  {
    id: "ai-video",
    title: "AI Video Generation",
    categories: ["AI Video Generation", "AI Videos"],
    bookService: "AI Video Generation",
    icon: "ai-reel",
    top: "#7c3aed",
    bot: "#2e1065",
    glow: "rgba(167, 139, 250, 0.55)",
    desc: "Cinematic AI-directed ad films, product reveals, and next-gen visual storytelling engineered to captivate audiences.",
    highlights: ["AI Ad Videos", "Cinematic AI Storytelling", "Custom AI Avatars", "Brand Promo Visuals"]
  },
  {
    id: "video-editing",
    title: "Creative Video Editing",
    categories: ["Creative Video Editing", "Video Editing"],
    bookService: "Creative Video Editing",
    icon: "clapperboard",
    top: "#e11d48",
    bot: "#4c0519",
    glow: "rgba(251, 113, 133, 0.52)",
    desc: "High-retention Instagram Reels, YouTube long-form edits, motion graphics, VFX, and filmic color grading.",
    highlights: ["Instagram Reels & Shorts", "YouTube Long-Form", "Motion Graphics & VFX", "Color Grading & Sound"]
  },
  {
    id: "photo-logo",
    title: "Photo & Logo Design",
    categories: ["Photo Editing & Retouching", "Thumbnail Design", "Logo Design", "Photo Editing"],
    bookService: "Photo Editing & Retouching",
    icon: "aperture",
    top: "#059669",
    bot: "#022c22",
    glow: "rgba(52, 211, 153, 0.5)",
    desc: "Studio-grade photo retouching, luxury brand logo identities, and scroll-stopping high-CTR thumbnails.",
    highlights: ["Portrait & Product Retouching", "Luxury Logo Identity", "High-CTR Thumbnails", "Dark & Light Brand Kits"]
  },
  {
    id: "ppt-decks",
    title: "PPT & Pitch Decks",
    categories: ["PPT & Pitch Decks"],
    bookService: "PPT & Pitch Decks",
    icon: "presentation",
    top: "#d97706",
    bot: "#451a03",
    glow: "rgba(251, 191, 36, 0.52)",
    desc: "Investor-ready startup decks and corporate presentations with sharp narrative structure, charts, and animated slides.",
    highlights: ["Startup Investor Pitch Decks", "Corporate Presentations", "Custom Infographics & Charts", "Clean Animated Slides"]
  },
  {
    id: "hackathon-projects",
    title: "Hackathon Projects",
    categories: ["Hackathon Projects"],
    bookService: "Hackathon Projects",
    icon: "trophy",
    top: "#0891b2",
    bot: "#083344",
    glow: "rgba(56, 189, 248, 0.52)",
    desc: "Rapidly built full-stack software prototypes and working AI/Web MVPs ready for live judging demos and showcases.",
    highlights: ["Full-Stack Software Prototypes", "AI & Web App MVPs", "Live Demo Deployment", "Technical Documentation"]
  }
];

const EXTRA_DOOR_PALETTES = [
  { top: "#4f46e5", bot: "#1e1b4b", glow: "rgba(129, 140, 248, 0.52)" },
  { top: "#c026d3", bot: "#4a044e", glow: "rgba(232, 121, 249, 0.52)" },
  { top: "#0d9488", bot: "#042f2e", glow: "rgba(45, 212, 191, 0.5)" },
  { top: "#ca8a04", bot: "#422006", glow: "rgba(250, 204, 21, 0.52)" }
];

let activeDoorObj = null;
let doorOpenTimer = null;

function getAllDoors() {
  const covered = new Set();
  CORE_DOORS.forEach((d) => d.categories.forEach((c) => covered.add(c.toLowerCase())));

  const customCats = [];
  const seenExtra = new Set();
  [...loadCustomCategories(), ...cloudProjects.map((p) => p.category).filter(Boolean)].forEach((cat) => {
    const clean = String(cat).trim();
    const low = clean.toLowerCase();
    if (!clean || low === "all" || covered.has(low) || seenExtra.has(low)) return;
    seenExtra.add(low);
    customCats.push(clean);
  });

  const extraDoors = customCats.map((cat, idx) => {
    const pal = EXTRA_DOOR_PALETTES[idx % EXTRA_DOOR_PALETTES.length];
    return {
      id: `custom-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: cat,
      categories: [cat],
      bookService: cat,
      icon: "sparkles",
      top: pal.top,
      bot: pal.bot,
      glow: pal.glow,
      desc: `Explore our creative showcase and live projects inside ${cat}.`,
      highlights: ["Custom Creative Solutions", "High-Impact Execution", "Tailored Brand Finish", "Dedicated Founder Support"]
    };
  });

  return [...CORE_DOORS, ...extraDoors];
}

function renderHomeDoors() {
  const grid = document.getElementById("doorsGrid");
  if (!grid) return;

  const doors = getAllDoors();
  grid.innerHTML = doors
    .map(
      (door) => `
      <button
        type="button"
        class="door-item"
        role="listitem"
        data-door-id="${door.id}"
        style="--door-top:${door.top}; --door-bot:${door.bot}; --door-glow:${door.glow};"
        aria-label="Open ${door.title} door"
      >
        <div class="door-frame">
          <div class="door-portal" aria-hidden="true">
            <span class="door-portal-spark"></span>
          </div>
          <div class="door-leaf">
            <div class="door-panel-box door-panel-top">
              <div class="door-crest" aria-hidden="true">${ICONS[door.icon] || ICONS.sparkles}</div>
              <span class="door-nameplate">${door.title}</span>
            </div>
            <div class="door-handle-wrap" aria-hidden="true">
              <div class="door-handle-plate">
                <span class="door-handle-knob"></span>
              </div>
            </div>
            <div class="door-panel-box door-panel-bottom">
              <span class="door-hint-label">Tap to open</span>
            </div>
          </div>
        </div>
        <span class="door-shadow" aria-hidden="true"></span>
      </button>`
    )
    .join("");

  grid.querySelectorAll("[data-door-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const door = doors.find((d) => d.id === btn.getAttribute("data-door-id"));
      if (!door) return;
      grid.querySelectorAll(".door-item").forEach((el) => el.classList.remove("is-opening"));
      btn.classList.add("is-opening");
      if (doorOpenTimer) clearTimeout(doorOpenTimer);
      doorOpenTimer = setTimeout(() => {
        openDoorRoom(door);
      }, 420);
    });
  });
}

function renderDoorProjects(door) {
  const projEl = document.getElementById("doorRoomProjects");
  if (!projEl || !door) return;

  const matchSet = new Set(door.categories.map((c) => c.toLowerCase()));
  const matching = cloudProjects.filter((p) => matchSet.has(String(p.category || "").toLowerCase()));

  if (!matching.length) {
    projEl.innerHTML = `<div class="door-empty-note">Live projects for ${door.title} will appear here as soon as they are published to Firebase.</div>`;
    return;
  }

  projEl.innerHTML = matching
    .map((item) => {
      const src = getMediaSrc(item);
      const isVideo = item.mediaType === "video" || item.mediaType === "session-video";
      const thumb = src
        ? isVideo
          ? `<video src="${src}" muted playsinline preload="metadata"></video>`
          : `<img src="${src}" alt="${item.title}" loading="lazy" />`
        : `<span>${item.category}</span>`;

      return `
      <button type="button" class="door-proj-card" data-door-proj="${item.id}">
        <div class="door-proj-thumb">${thumb}</div>
        <div class="door-proj-body">
          <span class="door-proj-title">${item.title}</span>
          <span class="door-proj-cat">${item.category}</span>
        </div>
      </button>`;
    })
    .join("");

  projEl.querySelectorAll("[data-door-proj]").forEach((card) => {
    card.addEventListener("click", () => {
      const item = matching.find((p) => p.id === card.getAttribute("data-door-proj"));
      if (item) openProjectModal(item);
    });
  });
}

function openDoorRoom(door) {
  const overlay = document.getElementById("doorRoomOverlay");
  const card = document.getElementById("doorRoomCard");
  if (!overlay || !card || !door) return;

  activeDoorObj = door;
  card.style.setProperty("--room-glow", door.glow);

  const iconEl = document.getElementById("doorRoomIcon");
  if (iconEl) iconEl.innerHTML = ICONS[door.icon] || ICONS.sparkles;

  const titleEl = document.getElementById("doorRoomTitle");
  if (titleEl) titleEl.textContent = door.title;

  const descEl = document.getElementById("doorRoomDesc");
  if (descEl) descEl.textContent = door.desc;

  const hiEl = document.getElementById("doorRoomHighlights");
  if (hiEl) {
    hiEl.innerHTML = (door.highlights || []).map((h) => `<li>${h}</li>`).join("");
  }

  renderDoorProjects(door);

  overlay.hidden = false;
  overlay.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => overlay.classList.add("open"));
}

function refreshActiveDoorRoom() {
  if (activeDoorObj) renderDoorProjects(activeDoorObj);
}

function closeDoorRoom() {
  const overlay = document.getElementById("doorRoomOverlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    if (!overlay.classList.contains("open")) overlay.hidden = true;
  }, 320);
  document.querySelectorAll(".door-item.is-opening").forEach((el) => el.classList.remove("is-opening"));
  activeDoorObj = null;
}

function initHomeDoors() {
  renderHomeDoors();

  document.getElementById("backToDoorsBtn")?.addEventListener("click", closeDoorRoom);
  document.getElementById("doorRoomBackdrop")?.addEventListener("click", closeDoorRoom);

  document.getElementById("doorBookBtn")?.addEventListener("click", () => {
    const svc = activeDoorObj ? activeDoorObj.bookService : "";
    closeDoorRoom();
    switchView("contact");
    const select = document.getElementById("serviceSelect");
    if (select && svc) {
      select.value = svc;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });

  document.getElementById("heroScrollCue")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("doorsSection")?.scrollIntoView({ behavior: "smooth" });
  });
}

/* ============================================================
   INIT (Safe for ES Module timing when DOMContentLoaded already fired)
   ============================================================ */
function initApp() {
  initAntiCopyProtection();
  initBackToAdminPill();
  hydrateIcons();
  applyContactLinks();
  initCloudContact();
  renderServices();
  renderFilterTabs();
  renderPortfolioContent();
  initCloudPortfolio();
  renderTeam();
  initViewSwitcher();
  initModalEvents();
  initContactForm();
  initSettingsMenu();
  initThemeSwitcher();
  initAboutAccordion();
  initZoomLock();
  initWebsiteQrCode();
  initHomeLiquidShader();
  initHomeCursorIntro();
  initHomeDoors();
  initPortfolioCanvas();
  initContactCanvas();
  bindClickRipples(document);
  registerServiceWorker();

  // Live-sync categories & theme changes made in another tab (projects & contact come strictly from Firestore)
  window.addEventListener("storage", (e) => {
    if (e.key === CATEGORIES_STORAGE_KEY) { renderFilterTabs(); renderPortfolioContent(); }
    if (e.key === THEME_STORAGE_KEY && e.newValue) applyTheme(e.newValue);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp, { once: true });
} else {
  initApp();
}

/* ============================================================
   PWA SERVICE WORKER REGISTRATION (Skips file:// to avoid errors)
   ============================================================ */
function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol !== "https:" && window.location.protocol !== "http:") return;
  const doRegister = () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      /* gracefully ignore registration issues in restricted environments */
    });
  };
  if (document.readyState === "complete") doRegister();
  else window.addEventListener("load", doRegister, { once: true });
}
