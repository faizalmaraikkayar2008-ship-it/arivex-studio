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
  updateDoc,
  deleteDoc,
  doc,
  increment,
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
    backToDoors: "Back to Doors",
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
    backToDoors: "கதவுகளுக்குத் திரும்பு",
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

  // Sync global top-right hanging Gold & Wood Wind Chime ambient glow state
  const chimeBtn = document.getElementById("windChimeToggle");
  if (chimeBtn) {
    chimeBtn.setAttribute("data-chime-light", isLight ? "true" : "false");
    chimeBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
    chimeBtn.setAttribute(
      "title",
      isLight
        ? "Hover for breeze & chimes • Click to switch to Dark Mode"
        : "Hover for breeze & chimes • Click to switch to Light Mode"
    );
  }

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

/* ============================================================
   INTERACTIVE HANGING GOLD & WOOD WIND CHIME
   Spring wind physics + Web Audio API pentatonic chimes (C6 D6 E6 G6 A6)
   Zero external MP3 files needed • Smooth Dark / Light ambient aura toggle
   ============================================================ */
function initWindChime() {
  const chimeBtn = document.getElementById("windChimeToggle");
  const clapperEl = document.getElementById("chimeClapperGroup");
  if (!chimeBtn) return;

  const tubeEls = Array.from(chimeBtn.querySelectorAll(".chime-tube-group"));
  if (!tubeEls.length) return;

  // 10-note cascading pentatonic harmonic bell scale (lower tubes = deeper pitch)
  const FREQS = [
    1760.00, // Tube 0 (back short) A6
    1046.50, // Tube 1 (back long)  C6
    1975.53, // Tube 2 (front shortest) B6
    1567.98, // Tube 3 G6
    1318.51, // Tube 4 E6
    1174.66, // Tube 5 D6
    1046.50, // Tube 6 C6
    880.00,  // Tube 7 A5
    783.99,  // Tube 8 G5
    659.25   // Tube 9 (front longest) E5
  ];

  let audioCtx = null;
  const unlockAudio = () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch {
      return null;
    }
  };

  // Unlock Web Audio cleanly on first interaction
  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlockAudio, { passive: true, once: true });
  });

  const lastNoteTime = FREQS.map(() => 0);

  const playChimeNote = (idx, intensity = 0.7) => {
    // Play metallic chime sound ONLY on the main Home / 5-Doors exterior screen
    if (activeView !== "home") return;

    const nowMs = performance.now();
    if (nowMs - lastNoteTime[idx] < 340) return;
    lastNoteTime[idx] = nowMs;

    const ctx = audioCtx;
    if (!ctx || ctx.state !== "running") return;

    const freq = FREQS[idx] || 1046.5;
    const t0 = ctx.currentTime;
    const vol = Math.min(0.085, 0.025 + intensity * 0.055);

    try {
      // Warm fundamental sine
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, t0);

      // Crystalline metallic bell overtone partial (2.756x ideal tube ratio)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2.756, t0);

      const decay = 2.0 + (4 - idx) * 0.18;
      gain1.gain.setValueAtTime(0.0001, t0);
      gain1.gain.exponentialRampToValueAtTime(vol, t0 + 0.014);
      gain1.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

      gain2.gain.setValueAtTime(0.0001, t0);
      gain2.gain.exponentialRampToValueAtTime(vol * 0.24, t0 + 0.008);
      gain2.gain.exponentialRampToValueAtTime(0.0001, t0 + decay * 0.36);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + decay + 0.05);
      osc2.stop(t0 + decay * 0.4 + 0.05);
    } catch {
      /* ignore audio errors gracefully */
    }
  };

  // Realistic damped harmonic pendulum physics (low friction 0.985 -> sways 4-5s naturally!)
  const tubes = tubeEls.map((el, i) => ({
    el,
    angle: 0,
    omega: 0,
    stiffness: Math.max(0.011, 0.032 - i * 0.0019), // Longer tubes swing slower & deeper
    damping: 0.985
  }));

  const clapper = { angle: 0, omega: 0, stiffness: 0.016, damping: 0.984 };

  // Queue staggered breeze impulses so spiral tubes ripple naturally in sequence
  const pendingGusts = [];
  let lastPx = null;
  let lastPy = null;

  const applyBreeze = (px, py) => {
    if (lastPx === null) { lastPx = px; lastPy = py; return; }
    const mvx = Math.max(-24, Math.min(24, px - lastPx));
    lastPx = px;
    lastPy = py;

    if (Math.abs(mvx) < 1.0) return;

    const r = chimeBtn.getBoundingClientRect();
    const cx = r.left + r.width * 0.5;
    const cy = r.top + r.height * 0.45;
    const dist = Math.hypot(px - cx, py - cy);

    // Gentle breeze across screen; stronger & musical near the hanging chime
    const nearBoost = dist < 210 ? (1 - dist / 210) * 1.15 : 0.14;
    const impulse = mvx * 0.022 * nearBoost;
    const nowMs = performance.now();

    tubes.forEach((_, i) => {
      pendingGusts.push({
        idx: i,
        at: nowMs + i * 28,
        dv: impulse * (0.78 + (i % 3) * 0.16)
      });
    });
    clapper.omega += impulse * 0.9;

    // Trigger soft metallic chime note when breeze sweeps near the spiral tubes
    if (dist < 180 && Math.abs(mvx) > 3.2) {
      const idx = 2 + Math.floor(Math.random() * (tubes.length - 2));
      playChimeNote(idx, Math.min(1, Math.abs(mvx) / 20));
    }
  };

  window.addEventListener("pointermove", (e) => applyBreeze(e.clientX, e.clientY), { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) applyBreeze(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  document.addEventListener("mouseleave", () => { lastPx = null; lastPy = null; });

  // Clicking / tapping sets the spiral swaying gently with a cascading chord and toggles theme
  chimeBtn.addEventListener("click", () => {
    unlockAudio();
    const nowMs = performance.now();
    tubes.forEach((_, i) => {
      pendingGusts.push({
        idx: i,
        at: nowMs + i * 45,
        dv: (i % 2 === 0 ? 1 : -1) * (0.58 + (i % 4) * 0.12)
      });
    });
    clapper.omega += 1.4;

    // Peaceful cascading pentatonic arpeggio ONLY when on Home / 5-Doors exterior screen
    if (activeView === "home") {
      [9, 7, 5, 4].forEach((noteIdx, k) => {
        setTimeout(() => playChimeNote(noteIdx, 0.8), k * 110);
      });
    }

    const isCurrentlyLight = document.documentElement.getAttribute("data-theme") === "light";
    applyTheme(isCurrentlyLight ? "dark" : "light");
  });

  const step = () => {
    const nowMs = performance.now();

    // Release staggered breeze impulses smoothly across the spiral tubes
    for (let k = pendingGusts.length - 1; k >= 0; k--) {
      if (nowMs >= pendingGusts[k].at) {
        const g = pendingGusts[k];
        if (tubes[g.idx]) tubes[g.idx].omega += g.dv;
        pendingGusts.splice(k, 1);
      }
    }

    // Center clapper harmonic pendulum
    clapper.omega = (clapper.omega - clapper.angle * clapper.stiffness) * clapper.damping;
    clapper.angle = Math.max(-18, Math.min(18, clapper.angle + clapper.omega));
    if (clapperEl) {
      clapperEl.style.transform = `rotate(${clapper.angle.toFixed(2)}deg)`;
    }

    // Independent slow-tapering sway for all 10 spiral tubes
    tubes.forEach((tube, i) => {
      tube.omega = (tube.omega - tube.angle * tube.stiffness) * tube.damping;
      tube.angle = Math.max(-16, Math.min(16, tube.angle + tube.omega));
      tube.el.style.transform = `rotate(${tube.angle.toFixed(2)}deg)`;

      const relSpeed = Math.abs(tube.omega - clapper.omega);
      if (relSpeed > 0.34 && Math.abs(tube.angle - clapper.angle) < 1.1) {
        playChimeNote(i, Math.min(0.75, relSpeed * 0.42));
      }
    });

    requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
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
  initWindChime();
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

let pendingScrollToDoors = false;

function scrollHomeToDoors() {
  setTimeout(() => {
    const doors = document.getElementById("doorsSection");
    const scroller = document.getElementById("homeScroll");
    if (doors && scroller) {
      scroller.scrollTo({ top: doors.offsetTop, behavior: "smooth" });
    } else {
      doors?.scrollIntoView({ behavior: "smooth" });
    }
  }, 120);
}

function pushAppHistory(state, hash) {
  try {
    const current = window.history.state || {};
    if (current.view === state.view && (current.modal || null) === (state.modal || null)) {
      return;
    }
    window.history.pushState(state, "", hash);
  } catch { /* ignore history restrictions on file:// */ }
}

function switchView(targetView, { animate = true, fromPopstate = false, scrollToDoors = false } = {}) {
  if (!VIEW_ORDER.includes(targetView)) return;
  if (targetView === activeView && animate && !scrollToDoors) return;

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
  if (nextScroller && !scrollToDoors) nextScroller.scrollTop = 0;

  activeView = targetView;
  document.body.setAttribute("data-active-view", targetView);
  saveActiveView(targetView);

  if (!fromPopstate) {
    stopFounderSpeech();
    pushAppHistory({ view: targetView, modal: null }, `#${targetView}`);
  } else if (targetView !== activeView) {
    stopFounderSpeech();
  }

  nextPanel.classList.remove("is-leaving");
  nextPanel.classList.add("is-active");
  nextPanel.setAttribute("aria-hidden", "false");

  document.querySelectorAll(".app-tab, .desktop-nav-link").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-view-target") === targetView);
  });

  if (targetView === "settings" && typeof renderWebsiteQrCode === "function") {
    renderWebsiteQrCode();
  }

  if (targetView === "home" && scrollToDoors) {
    scrollHomeToDoors();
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

  // Seed history stack so Android/mobile Back button always returns to Home before exiting
  try {
    window.history.replaceState({ view: "home", modal: null }, "", "#home");
    if (initialView !== "home") {
      switchView(initialView, { animate: false, fromPopstate: true });
      window.history.pushState({ view: initialView, modal: null }, "", `#${initialView}`);
    }
  } catch {
    if (initialView !== "home") switchView(initialView, { animate: false, fromPopstate: true });
  }

  // Handle Android hardware Back button & iOS/mobile swipe-back gesture
  window.addEventListener("popstate", (e) => {
    const founderModal = document.getElementById("founderModal");
    if (founderModal && founderModal.classList.contains("open")) {
      closeFounderModal({ fromPopstate: true });
      return;
    }

    const demoModal = document.getElementById("demoModal");
    if (demoModal && demoModal.classList.contains("open")) {
      closeProjectModal({ fromPopstate: true });
      return;
    }

    const stateView = e.state && e.state.view;
    const hashView = (window.location.hash || "").replace("#", "").toLowerCase();
    const target = VIEW_ORDER.includes(stateView)
      ? stateView
      : VIEW_ORDER.includes(hashView)
        ? hashView
        : "home";

    const shouldScrollDoors = pendingScrollToDoors || (target === "home" && activeView !== "home");
    pendingScrollToDoors = false;

    if (target !== activeView || shouldScrollDoors) {
      switchView(target, { fromPopstate: true, scrollToDoors: shouldScrollDoors });
    }
  });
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
                      ? `<a href="${item.liveUrl}" class="btn btn-outline btn-sm ripple-btn" data-track-view="${item.id}" target="_blank" rel="noopener noreferrer">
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

  // Silently track direct external link clicks without altering public UI
  container.querySelectorAll("[data-track-view]").forEach((link) => {
    link.addEventListener("click", () => {
      trackProjectView(link.getAttribute("data-track-view"));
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

/* ============================================================
   FOUNDER SIDE-STANDING TALKING MALE PRESENTER & PHONETIC VOICE INTROS
   (Lip-sync mouth, head nods, hand gestures • Phonetic names in audio ONLY)
   ============================================================ */
const FOUNDER_VOICE_SCRIPTS = {
  "Mohammed Faizal":
    "Hi, I am Muhammed Faizal, Co-Founder of Arivex Studio, specializing in Web and App Development. I architect custom websites, full-stack web applications, and high-performance mobile apps.",
  "Jayapal":
    "Hi, I am Jaya-paal, Co-Founder of Arivex Studio, specializing in Web and App Development. I craft sleek user interfaces, responsive web platforms, and scalable full-stack solutions.",
  "Rajashekar":
    "Hi, I am Raja-shekhar, Co-Founder of Arivex Studio, specializing in AI Video Generation and AI Ad Videos. I produce next-generation AI commercial ads and cinematic brand visuals.",
  "Lingeshwaran":
    "Hi, I am Lingesh-waran, Co-Founder of Arivex Studio, specializing in Creative Video Editing. I deliver high-retention Reels, YouTube videos, motion graphics, and color grading.",
  "Mothi":
    "Hi, I am Mothy, Co-Founder of Arivex Studio, specializing in Photo Editing and Visual Retouching. I craft studio-grade photo retouching, thumbnails, and luxury brand designs."
};

function buildFounderPresenterSvg(name) {
  const hasGlasses = name === "Mohammed Faizal" || name === "Rajashekar";
  const hasHeadset = name === "Lingeshwaran";
  const hairPath =
    name === "Jayapal"
      ? "M95 72c0-28 15-42 35-42s35 14 35 42c-7-12-17-19-35-19s-28 7-35 19z"
      : name === "Mothi"
        ? "M93 75c-1-27 14-46 37-46 22 0 36 17 37 45-8-16-20-23-35-22-16 0-29 8-39 23z"
        : "M93 73c0-27 15-44 37-44 23 0 37 18 37 44-7-14-18-22-37-22-17 0-30 8-37 22z";

  return `
    <svg viewBox="0 0 260 360" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pr-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF4D0"/>
          <stop offset="52%" stop-color="#D4AF37"/>
          <stop offset="100%" stop-color="#8C6209"/>
        </linearGradient>
        <linearGradient id="pr-suit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#292832"/>
          <stop offset="55%" stop-color="#141319"/>
          <stop offset="100%" stop-color="#0B0A0F"/>
        </linearGradient>
        <linearGradient id="pr-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1F1D24"/>
          <stop offset="100%" stop-color="#0D0C10"/>
        </linearGradient>
        <linearGradient id="pr-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EAC09A"/>
          <stop offset="100%" stop-color="#C69167"/>
        </linearGradient>
        <linearGradient id="pr-pants" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1A1922"/>
          <stop offset="100%" stop-color="#09090D"/>
        </linearGradient>
      </defs>

      <!-- Legs / Tailored Dark Trousers -->
      <path d="M98 286h28l4 64c0 4-3 7-7 7h-22c-4 0-7-3-7-7l4-64z" fill="url(#pr-pants)"/>
      <path d="M134 286h28l4 64c0 4-3 7-7 7h-22c-4 0-7-3-7-7l4-64z" fill="url(#pr-pants)"/>

      <!-- Torso / Luxury Dark & Gold Studio Blazer -->
      <path d="M84 156c6-12 22-22 46-22s40 10 46 22l10 132c0 6-5 10-11 10H85c-6 0-11-4-11-10l10-132z" fill="url(#pr-suit)" stroke="rgba(212,175,55,0.28)" stroke-width="1.2"/>
      <!-- Inner Crew Tee -->
      <path d="M111 142h38l8 144h-54l8-144z" fill="url(#pr-shirt)"/>
      <!-- Gold-Piped Blazer Lapels -->
      <path d="M111 142l19 66-22-48 3-18z" fill="#1F1E27" stroke="url(#pr-gold)" stroke-width="1.3"/>
      <path d="M149 142l-19 66 22-48-3-18z" fill="#1F1E27" stroke="url(#pr-gold)" stroke-width="1.3"/>
      <!-- Gold Pocket Square & Belt Buckle -->
      <polygon points="154,192 169,192 164,183 157,187" fill="url(#pr-gold)"/>
      <rect x="116" y="274" width="28" height="10" rx="2.5" fill="url(#pr-gold)"/>
      <rect x="122" y="276.5" width="16" height="5" rx="1.2" fill="#111015"/>

      <!-- Left Articulated Arm & Hand (Gestures while speaking) -->
      <g class="pres-arm-left">
        <path d="M88 158c-14 8-22 24-24 52l-3 28c-1 8 4 14 12 14h6c7 0 13-5 13-12l4-46" fill="url(#pr-suit)" stroke="rgba(212,175,55,0.22)" stroke-width="1.1"/>
        <path d="M62 242c-6 4-10 12-7 19 3 7 11 9 18 5 6-3 10-12 7-19l-18-5z" fill="url(#pr-skin)"/>
      </g>

      <!-- Right Articulated Arm & Presenting Hand (Explains while speaking) -->
      <g class="pres-arm-right">
        <path d="M172 158c15 8 24 26 26 52l3 24c1 8-5 14-12 14h-6c-7 0-12-5-13-12l-5-44" fill="url(#pr-suit)" stroke="rgba(212,175,55,0.22)" stroke-width="1.1"/>
        <path d="M198 238c8 1 14 8 13 15-1 8-9 12-16 10-7-2-11-9-9-17l12-8z" fill="url(#pr-skin)"/>
        <!-- Subtle Gold Watch Band -->
        <rect x="176" y="232" width="16" height="4.5" rx="1.8" fill="url(#pr-gold)"/>
      </g>

      <!-- Neck -->
      <rect x="119" y="114" width="22" height="28" rx="8" fill="url(#pr-skin)"/>

      <!-- Articulated Head (Nods gently while speaking) -->
      <g class="pres-head">
        <!-- Ears -->
        <ellipse cx="94" cy="82" rx="7" ry="10" fill="#D4A076"/>
        <ellipse cx="166" cy="82" rx="7" ry="10" fill="#D4A076"/>
        <!-- Sculpted Face -->
        <path d="M98 76c0-22 14-35 32-35s32 13 32 35c0 22-14 40-32 40s-32-18-32-40z" fill="url(#pr-skin)"/>
        <!-- Modern Hair -->
        <path d="${hairPath}" fill="#16141A"/>
        <path d="M107 44c10-7 32-9 47-2" stroke="url(#pr-gold)" stroke-width="1.3" opacity="0.5" stroke-linecap="round"/>

        <!-- Eyebrows -->
        <path d="M109 73c4-2.5 9-2.5 13 0" stroke="#1F1915" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M138 73c4-2.5 9-2.5 13 0" stroke="#1F1915" stroke-width="2.4" stroke-linecap="round"/>

        <!-- Eyes + Subtle Blink -->
        <circle cx="115.5" cy="81" r="3.4" fill="#17151B"/>
        <circle cx="116.8" cy="79.8" r="1.1" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="144.5" cy="81" r="3.4" fill="#17151B"/>
        <circle cx="145.8" cy="79.8" r="1.1" fill="#FFFFFF" opacity="0.85"/>
        <line class="pres-eyelid" x1="110" y1="81" x2="121" y2="81" stroke="#C69167" stroke-width="6.5" stroke-linecap="round"/>
        <line class="pres-eyelid" x1="139" y1="81" x2="150" y2="81" stroke="#C69167" stroke-width="6.5" stroke-linecap="round"/>

        <!-- Nose -->
        <path d="M130 82v10c-2 2-4 2-6 1" stroke="#A87450" stroke-width="1.8" stroke-linecap="round"/>

        <!-- Calm Confident Smile (Shown when idle) -->
        <path class="pres-mouth-smile" d="M118 99c6 5 18 5 24 0" stroke="#7A482F" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Dynamic Talking Lip-Sync Mouth (Shown while speaking) -->
        <g class="pres-mouth-talk">
          <ellipse cx="130" cy="100" rx="10.5" ry="6.2" fill="#5D2421"/>
          <path d="M122 97.5h16c-1 2.2-3 3.2-8 3.2s-7-1-8-3.2z" fill="#FAF6F0"/>
          <ellipse cx="130" cy="103.5" rx="6" ry="2.4" fill="#C46A62"/>
        </g>

        ${
          hasGlasses
            ? `<rect x="105.5" y="74.5" width="19" height="12.5" rx="4.5" stroke="url(#pr-gold)" stroke-width="2" fill="rgba(255,255,255,0.06)"/>
               <rect x="135.5" y="74.5" width="19" height="12.5" rx="4.5" stroke="url(#pr-gold)" stroke-width="2" fill="rgba(255,255,255,0.06)"/>
               <line x1="124.5" y1="80" x2="135.5" y2="80" stroke="url(#pr-gold)" stroke-width="1.9"/>`
            : ""
        }
        ${
          hasHeadset
            ? `<path d="M90 80a40 40 0 0 1 80 0" stroke="url(#pr-gold)" stroke-width="3.2" fill="none"/>
               <rect x="85" y="73" width="9" height="18" rx="4" fill="url(#pr-gold)"/>
               <rect x="166" y="73" width="9" height="18" rx="4" fill="url(#pr-gold)"/>
               <path d="M89 88c2 14 14 18 28 16" stroke="url(#pr-gold)" stroke-width="1.8" stroke-linecap="round"/>`
            : ""
        }
      </g>
    </svg>`;
}

const SPEAKER_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const REPLAY_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`;

let activeFounderScript = "";
let hasPlayedFounderOnce = false;
let boundaryPulseTimer = null;

function setVoiceBtnState(state) {
  const btn = document.getElementById("founderVoiceBtn");
  const icon = document.getElementById("founderVoiceIcon");
  const label = document.getElementById("founderVoiceLabel");
  const stage = document.getElementById("founderPresenterStage");
  if (!btn || !label) return;

  const speaking = state === "speaking";
  btn.classList.toggle("is-speaking", speaking);
  btn.setAttribute("aria-pressed", String(speaking));
  if (stage) {
    stage.classList.toggle("is-speaking", speaking);
    if (!speaking) stage.classList.remove("is-boundary-pop");
  }

  if (speaking) {
    label.textContent = "Speaking...";
  } else if (state === "replay") {
    label.textContent = "Replay Audio";
    if (icon) icon.innerHTML = REPLAY_ICON_SVG;
  } else {
    label.textContent = "Listen Intro";
    if (icon) icon.innerHTML = SPEAKER_ICON_SVG;
  }
}

function stopFounderSpeech() {
  if (boundaryPulseTimer) {
    clearTimeout(boundaryPulseTimer);
    boundaryPulseTimer = null;
  }
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  } catch { /* ignore */ }
  setVoiceBtnState(hasPlayedFounderOnce ? "replay" : "idle");
}

function pickMaleVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;
  const preferred = [
    /google uk english male/i,
    /microsoft (david|mark|guy|ryan|george|richard)/i,
    /\b(daniel|alex|aaron|oliver|thomas|rishi|prabhat)\b/i,
    /\bmale\b/i
  ];
  for (const re of preferred) {
    const found = voices.find((v) => v.lang.startsWith("en") && re.test(v.name));
    if (found) return found;
  }
  return voices.find((v) => v.lang.startsWith("en")) || voices[0];
}

function playFounderSpeech() {
  if (!activeFounderScript || !("speechSynthesis" in window)) return;
  const btn = document.getElementById("founderVoiceBtn");
  if (btn?.classList.contains("is-speaking")) {
    stopFounderSpeech();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(activeFounderScript);
    const voice = pickMaleVoice();
    if (voice) utter.voice = voice;
    utter.lang = "en-US";
    utter.rate = 0.96;
    utter.pitch = 0.94;

    utter.onstart = () => {
      hasPlayedFounderOnce = true;
      setVoiceBtnState("speaking");
    };
    utter.onboundary = () => {
      const stage = document.getElementById("founderPresenterStage");
      if (!stage || !stage.classList.contains("is-speaking")) return;
      stage.classList.add("is-boundary-pop");
      if (boundaryPulseTimer) clearTimeout(boundaryPulseTimer);
      boundaryPulseTimer = setTimeout(() => stage.classList.remove("is-boundary-pop"), 95);
    };
    utter.onend = () => setVoiceBtnState("replay");
    utter.onerror = () => setVoiceBtnState(hasPlayedFounderOnce ? "replay" : "idle");

    hasPlayedFounderOnce = true;
    setVoiceBtnState("speaking");
    window.speechSynthesis.speak(utter);
  } catch {
    setVoiceBtnState("idle");
  }
}

function openFounderModal(member) {
  const modal = document.getElementById("founderModal");
  if (!modal || !member) return;

  stopFounderSpeech();
  hasPlayedFounderOnce = false;
  activeFounderScript =
    FOUNDER_VOICE_SCRIPTS[member.name] ||
    `Hi, I am ${member.name}, Co-Founder of Arivex Studio, specializing in ${member.role}. ${member.bio || ""}`;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  const figureEl = document.getElementById("founderPresenterFigure");
  if (figureEl) figureEl.innerHTML = buildFounderPresenterSvg(member.name || "");

  setText("founderModalBadge", member.badge || "Co-Founder");
  setText("founderModalName", member.name || "");
  setText("founderModalRole", `${member.badge || "Co-Founder"} — ${member.role || ""}`);
  setText("founderModalBio", member.bio || member.focus || "");
  setVoiceBtnState("idle");

  const expEl = document.getElementById("founderModalExpertise");
  if (expEl) {
    const items = Array.isArray(member.expertise) ? member.expertise : [];
    expEl.innerHTML = items.map((tag) => `<span class="founder-exp-chip">${tag}</span>`).join("");
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  pushAppHistory({ view: activeView, modal: "founder" }, `#${activeView}`);
}

function closeFounderModal({ fromPopstate = false } = {}) {
  const modal = document.getElementById("founderModal");
  if (!modal) return;
  const wasOpen = modal.classList.contains("open");
  stopFounderSpeech();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (wasOpen && !fromPopstate && window.history.state?.modal === "founder") {
    try { window.history.back(); } catch { /* ignore */ }
  }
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
async function trackProjectView(projectId) {
  if (!projectId) return;
  try {
    await updateDoc(doc(db, "projects", projectId), {
      views: increment(1)
    });
  } catch (err) {
    console.warn("[ArivexCloud] Project view tracking skipped:", err && err.code);
  }
}

function openProjectModal(item) {
  const modal = document.getElementById("demoModal");
  if (!modal) return;
  if (item && item.id) trackProjectView(item.id);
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
  pushAppHistory({ view: activeView, modal: "project" }, `#${activeView}`);
}

function closeProjectModal({ fromPopstate = false } = {}) {
  const modal = document.getElementById("demoModal");
  if (!modal) return;
  const wasOpen = modal.classList.contains("open");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (wasOpen && !fromPopstate && window.history.state?.modal === "project") {
    try { window.history.back(); } catch { /* ignore */ }
  }
}

function initModalEvents() {
  document.getElementById("modalClose")?.addEventListener("click", () => closeProjectModal());
  document.getElementById("modalBackdrop")?.addEventListener("click", () => closeProjectModal());
  document.getElementById("founderModalClose")?.addEventListener("click", () => closeFounderModal());
  document.getElementById("founderModalBackdrop")?.addEventListener("click", () => closeFounderModal());
  document.getElementById("founderVoiceBtn")?.addEventListener("click", playFounderSpeech);
  // Preload browser speech voices cleanly so male voice picks reliably on first click
  if ("speechSynthesis" in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => { pickMaleVoice(); };
  }
  document.getElementById("modalInquireBtn")?.addEventListener("click", () => {
    closeProjectModal({ fromPopstate: true });
    switchView("contact");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeFounderModal();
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

/* Hidden Founder Admin Trigger: 5 rapid taps on brand logo -> ./admin.html */
function initHiddenAdminLogoTrigger() {
  const brand = document.querySelector(".app-topbar .brand");
  if (!brand) return;
  let tapCount = 0;
  let tapTimer = null;

  brand.addEventListener("click", () => {
    tapCount += 1;
    if (tapTimer) clearTimeout(tapTimer);
    if (tapCount >= 5) {
      tapCount = 0;
      window.location.href = "./admin.html";
      return;
    }
    tapTimer = setTimeout(() => { tapCount = 0; }, 1800);
  });
}

/* Inner pages '← Back to Doors' button -> return to Home & scroll smoothly to Doors */
function initBackToDoorsButtons() {
  document.querySelectorAll("[data-back-to-doors]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (activeView !== "home" && window.history.state?.view && window.history.state.view !== "home") {
        pendingScrollToDoors = true;
        try {
          window.history.back();
          return;
        } catch {
          pendingScrollToDoors = false;
        }
      }
      switchView("home", { scrollToDoors: true });
    });
  });
}

/* ============================================================
   HOME-ONLY LUXURY BRAND LOGO 3D ENTRANCE -> LETTER-BY-LETTER TITLE
   (Zero paint brushes, zero cursor arrows, zero background clutter)
   ============================================================ */
function initHomeLogoIntro() {
  const home = document.getElementById("home");
  if (!home) return;
  const titleEl = home.querySelector(".hero-3d-title");
  const originalTitleText = titleEl
    ? (titleEl.getAttribute("data-text") || titleEl.textContent || "ARIVEX STUDIO")
    : "ARIVEX STUDIO";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clearIntroClasses = () => {
    home.classList.remove("is-intro-playing", "is-intro-reveal-sub", "is-intro-reveal-cta");
  };

  if (prefersReduced || !titleEl) {
    clearIntroClasses();
    return;
  }

  // Wrap every character in inline spans so metallic shimmer gradient spans smoothly
  const spans = [];
  titleEl.textContent = "";
  for (const ch of originalTitleText) {
    const sp = document.createElement("span");
    sp.className = "print-char";
    sp.textContent = ch;
    titleEl.appendChild(sp);
    spans.push(sp);
  }

  const timers = [];
  const LOGO_SETTLE_MS = 180;  // Start clean letter-by-letter ARIVEX STUDIO reveal immediately
  const CHAR_STEP_MS = 74;     // Clean crisp rhythm per character of ARIVEX STUDIO

  // Letter-by-letter reveal of ARIVEX STUDIO
  spans.forEach((sp, i) => {
    const delay = LOGO_SETTLE_MS + i * CHAR_STEP_MS;
    timers.push(
      setTimeout(() => {
        sp.classList.add("is-printed");
      }, delay)
    );
  });

  const titleDoneMs = LOGO_SETTLE_MS + spans.length * CHAR_STEP_MS;

  // Subtitle fades in cleanly right after title completes
  timers.push(
    setTimeout(() => {
      home.classList.add("is-intro-reveal-sub");
    }, titleDoneMs + 80)
  );

  // Explore Services button & 5 Doors follow smoothly
  timers.push(
    setTimeout(() => {
      home.classList.add("is-intro-reveal-cta");
    }, titleDoneMs + 340)
  );

  // Clean up spans & intro classes once settled so DOM stays spotless
  timers.push(
    setTimeout(() => {
      clearIntroClasses();
      titleEl.textContent = originalTitleText;
    }, titleDoneMs + 1020)
  );

  // Safety clear if user navigates away early
  const cancelIfLeft = () => {
    if (activeView !== "home") {
      timers.forEach((id) => clearTimeout(id));
      clearIntroClasses();
      titleEl.textContent = originalTitleText;
    }
  };
  window.addEventListener("hashchange", cancelIfLeft, { once: true });
}

/* ============================================================
   5 VIDEO-STYLE ROUNDED-ARCH 3D DOORS + PREVIEW SLIDE STAGE
   (Royal Blue, Deep Plum, Sage Emerald, Terracotta, Charcoal Gold)
   Click any door -> others fade out, chosen door slides left & opens,
   preview card slides in on right with Enter + '← Back to all doors'.
   ============================================================ */
const ARCH_DOORS = [
  {
    id: "services",
    title: "Services",
    eyebrow: "What We Build",
    desc: "Explore our full suite of 10+ creative, software, and AI-powered digital solutions crafted under one roof.",
    tagline: "10+ digital & AI solutions",
    highlights: ["Web & App Development", "AI Video Generation", "Video & Photo Editing", "Pitch Decks & Brand Design"],
    finish: "royal",
    icon: "grid",
    targetView: "services",
    enterLabel: "Explore All Services"
  },
  {
    id: "portfolio",
    title: "Portfolio",
    eyebrow: "Live Cloud Showcase",
    desc: "Browse real client apps, websites, AI visuals, and creative edits synced live from Firebase Firestore.",
    tagline: "Live client apps & projects",
    highlights: ["Real-Time Cloud Gallery", "Filter by Service Category", "High-Res Project Previews", "Direct Inquiry Links"],
    finish: "plum",
    icon: "briefcase",
    targetView: "portfolio",
    enterLabel: "View Live Portfolio"
  },
  {
    id: "founders",
    title: "Founders",
    eyebrow: "The 5 Creators",
    desc: "Meet Mohammed Faizal, Jayapal, Rajashekar, Lingeshwaran, and Mothi — the five specialists leading Arivex Studio.",
    tagline: "Meet our 5 co-founders",
    highlights: ["Full-Stack & Mobile Devs", "AI Ad Video Specialists", "Motion & Color Editors", "Photo & Design Experts"],
    finish: "sage",
    icon: "users",
    targetView: "team",
    enterLabel: "Meet the Founders"
  },
  {
    id: "contact",
    title: "Contact",
    eyebrow: "Start a Project",
    desc: "Call any of our three direct studio numbers, connect on Instagram, or send a project inquiry straight to our inbox.",
    tagline: "Start your next project",
    highlights: ["3 Direct Phone Numbers", "Instagram Studio Profile", "Instant Inquiry Form", "Fast Team Response"],
    finish: "terracotta",
    icon: "message",
    targetView: "contact",
    enterLabel: "Open Contact Room"
  },
  {
    id: "settings",
    title: "Settings",
    eyebrow: "Preferences & Info",
    desc: "Switch between Dark and Light Mode, toggle English or Tamil language, view our Vision & Mission, and grab the site QR code.",
    tagline: "Theme, language & QR code",
    highlights: ["Dark & Light Theme", "English & தமிழ் Mode", "About Vision & Mission", "Scannable Website QR"],
    finish: "charcoal",
    icon: "settings",
    targetView: "settings",
    enterLabel: "Open Settings"
  }
];

/* Exact Top Gold Emblems (Gear, 4-Square Grid, Team, Mail, Settings Gear) */
const DOOR_EMBLEMS = {
  services: `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="de-svc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF5D2"/>
          <stop offset="52%" stop-color="#E5C05B"/>
          <stop offset="100%" stop-color="#A87E1B"/>
        </linearGradient>
      </defs>
      <path d="M24 7l2.5 3.4 4.2-.4 1.1 4.1 4 1.2-.7 4.1 3 2.8-2.1 3.6 1.6 3.9-3.3 2.5.2 4.2-4.1 1.1-1.4 3.9-4-.8-2.8 3-3.5-2.2-3.9 1.6-2.5-3.3-4.2.2-1.1-4.1-3.9-1.4.8-4-3-2.8 2.2-3.5-1.6-3.9 3.3-2.5-.2-4.2 4.1-1.1 1.4-3.9 4 .8L24 7z" stroke="url(#de-svc)" stroke-width="2" fill="rgba(244,212,124,0.12)" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="7.5" stroke="url(#de-svc)" stroke-width="2" fill="rgba(11,14,20,0.85)"/>
    </svg>`,
  portfolio: `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="de-pf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF5D2"/>
          <stop offset="52%" stop-color="#E5C05B"/>
          <stop offset="100%" stop-color="#A87E1B"/>
        </linearGradient>
      </defs>
      <rect x="9" y="9" width="12.5" height="12.5" rx="3" stroke="url(#de-pf)" stroke-width="2" fill="rgba(244,212,124,0.16)"/>
      <rect x="26.5" y="9" width="12.5" height="12.5" rx="3" stroke="url(#de-pf)" stroke-width="2" fill="rgba(244,212,124,0.16)"/>
      <rect x="9" y="26.5" width="12.5" height="12.5" rx="3" stroke="url(#de-pf)" stroke-width="2" fill="rgba(244,212,124,0.16)"/>
      <rect x="26.5" y="26.5" width="12.5" height="12.5" rx="3" stroke="url(#de-pf)" stroke-width="2" fill="rgba(244,212,124,0.16)"/>
    </svg>`,
  founders: `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="de-fn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF5D2"/>
          <stop offset="52%" stop-color="#E5C05B"/>
          <stop offset="100%" stop-color="#A87E1B"/>
        </linearGradient>
      </defs>
      <circle cx="24" cy="16" r="5" stroke="url(#de-fn)" stroke-width="1.9" fill="rgba(244,212,124,0.15)"/>
      <circle cx="12.5" cy="20" r="3.6" stroke="url(#de-fn)" stroke-width="1.6" fill="rgba(244,212,124,0.12)"/>
      <circle cx="35.5" cy="20" r="3.6" stroke="url(#de-fn)" stroke-width="1.6" fill="rgba(244,212,124,0.12)"/>
      <path d="M15.5 36c0-4.6 3.8-8 8.5-8s8.5 3.4 8.5 8" stroke="url(#de-fn)" stroke-width="2" stroke-linecap="round"/>
      <path d="M7 34.5c.4-3.3 2.7-5.8 5.8-5.8" stroke="url(#de-fn)" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M41 34.5c-.4-3.3-2.7-5.8-5.8-5.8" stroke="url(#de-fn)" stroke-width="1.7" stroke-linecap="round"/>
    </svg>`,
  contact: `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="de-ct" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF5D2"/>
          <stop offset="52%" stop-color="#E5C05B"/>
          <stop offset="100%" stop-color="#A87E1B"/>
        </linearGradient>
      </defs>
      <rect x="7" y="12" width="34" height="24" rx="4" stroke="url(#de-ct)" stroke-width="2" fill="rgba(244,212,124,0.12)"/>
      <path d="M8.5 14l15.5 11.5L39.5 14" stroke="url(#de-ct)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  settings: `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="de-st" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF5D2"/>
          <stop offset="52%" stop-color="#E5C05B"/>
          <stop offset="100%" stop-color="#A87E1B"/>
        </linearGradient>
      </defs>
      <path d="M21 6h6l1.2 4.3a13 13 0 0 1 3.7 1.5l3.9-2.2 4.2 4.2-2.2 3.9a13 13 0 0 1 1.5 3.7L43.5 23v6l-4.3 1.2a13 13 0 0 1-1.5 3.7l2.2 3.9-4.2 4.2-3.9-2.2a13 13 0 0 1-3.7 1.5L27 45.5h-6l-1.2-4.3a13 13 0 0 1-3.7-1.5l-3.9 2.2-4.2-4.2 2.2-3.9a13 13 0 0 1-1.5-3.7L4.5 29v-6l4.3-1.2a13 13 0 0 1 1.5-3.7l-2.2-3.9 4.2-4.2 3.9 2.2a13 13 0 0 1 3.7-1.5L21 6z" stroke="url(#de-st)" stroke-width="1.8" fill="rgba(244,212,124,0.12)" stroke-linejoin="round"/>
      <circle cx="24" cy="25.5" r="6" stroke="url(#de-st)" stroke-width="1.9" fill="rgba(11,14,20,0.85)"/>
    </svg>`
};

/* 5 Bespoke Glowing Electric-Blue (#00A8FF / #38BDF8) Lower-Half Tech / Circuit SVGs */
const DOOR_CIRCUITS = {
  services: `
    <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Angled vertical PCB circuit traces rising on the left-center -->
      <path d="M22 140V84l14-14V26" stroke="#00A8FF" stroke-width="2" stroke-linecap="round"/>
      <path d="M38 140V96l12-12V48" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M56 140V68l16-16V20" stroke="#00A8FF" stroke-width="2" stroke-linecap="round"/>
      <path d="M76 140V104l10-10V62" stroke="#38BDF8" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M96 140V86l-10-10V36" stroke="#00A8FF" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
      <circle cx="36" cy="26" r="3.5" fill="#38BDF8"/>
      <circle cx="50" cy="48" r="3" fill="#00A8FF"/>
      <circle cx="72" cy="20" r="3.8" fill="#7DD3FC"/>
      <circle cx="86" cy="62" r="2.8" fill="#38BDF8"/>
      <circle cx="86" cy="36" r="2.8" fill="#00A8FF"/>
    </svg>`,
  portfolio: `
    <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Parallel vertical glowing equalizer/data lines with node dots -->
      <line x1="28" y1="140" x2="28" y2="86" stroke="#00A8FF" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="48" y1="140" x2="48" y2="52" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="68" y1="140" x2="68" y2="30" stroke="#00A8FF" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="90" y1="140" x2="90" y2="18" stroke="#7DD3FC" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="112" y1="140" x2="112" y2="44" stroke="#00A8FF" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="132" y1="140" x2="132" y2="66" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="152" y1="140" x2="152" y2="94" stroke="#00A8FF" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="28" cy="86" r="3.5" fill="#7DD3FC"/>
      <circle cx="48" cy="52" r="3.5" fill="#38BDF8"/>
      <circle cx="68" cy="30" r="3.5" fill="#7DD3FC"/>
      <circle cx="90" cy="18" r="4" fill="#E0F2FE"/>
      <circle cx="112" cy="44" r="3.5" fill="#38BDF8"/>
      <circle cx="132" cy="66" r="3.5" fill="#7DD3FC"/>
      <circle cx="152" cy="94" r="3.5" fill="#38BDF8"/>
    </svg>`,
  founders: `
    <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Central glowing blue energy core radiating symmetrical circuit lines -->
      <circle cx="90" cy="70" r="18" stroke="#38BDF8" stroke-width="2" fill="rgba(0,168,255,0.22)"/>
      <circle cx="90" cy="70" r="9" fill="#7DD3FC"/>
      <path d="M90 52V14M90 88v52" stroke="#00A8FF" stroke-width="2" stroke-linecap="round"/>
      <path d="M76 58L58 40V18M104 58l18-18V18" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M76 82l-18 18v40M104 82l18 18v40" stroke="#00A8FF" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M72 70H32M108 70h40" stroke="#38BDF8" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="90" cy="14" r="3.2" fill="#E0F2FE"/>
      <circle cx="58" cy="18" r="3" fill="#38BDF8"/>
      <circle cx="122" cy="18" r="3" fill="#38BDF8"/>
      <circle cx="32" cy="70" r="2.8" fill="#7DD3FC"/>
      <circle cx="148" cy="70" r="2.8" fill="#7DD3FC"/>
    </svg>`,
  contact: `
    <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Diagonal angular cyber-circuit lines branching inward from left edge -->
      <path d="M0 24h42l26 26h44" stroke="#00A8FF" stroke-width="2" stroke-linecap="round"/>
      <path d="M0 54h32l24 24h70" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
      <path d="M0 84h24l26 26h52l14-14" stroke="#00A8FF" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M0 114h58l22-22h28" stroke="#38BDF8" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M68 50l14-14h32" stroke="#7DD3FC" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="112" cy="50" r="3.4" fill="#7DD3FC"/>
      <circle cx="126" cy="78" r="3.8" fill="#E0F2FE"/>
      <circle cx="116" cy="96" r="3.2" fill="#38BDF8"/>
      <circle cx="108" cy="92" r="2.8" fill="#00A8FF"/>
      <circle cx="114" cy="36" r="2.8" fill="#38BDF8"/>
    </svg>`,
  settings: `
    <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Interlocking glowing blue honeycomb hexagon grid -->
      <polygon points="54,48 70,38 86,48 86,68 70,78 54,68" stroke="#00A8FF" stroke-width="1.9" fill="rgba(0,168,255,0.12)"/>
      <polygon points="94,48 110,38 126,48 126,68 110,78 94,68" stroke="#38BDF8" stroke-width="1.9" fill="rgba(56,189,248,0.14)"/>
      <polygon points="74,78 90,68 106,78 106,98 90,108 74,98" stroke="#7DD3FC" stroke-width="2" fill="rgba(0,168,255,0.2)"/>
      <polygon points="34,78 50,68 66,78 66,98 50,108 34,98" stroke="#00A8FF" stroke-width="1.7" fill="rgba(0,168,255,0.08)"/>
      <polygon points="114,78 130,68 146,78 146,98 130,108 114,98" stroke="#00A8FF" stroke-width="1.7" fill="rgba(0,168,255,0.08)"/>
      <polygon points="54,108 70,98 86,108 86,128 70,138 54,128" stroke="#38BDF8" stroke-width="1.6" fill="rgba(56,189,248,0.1)"/>
      <polygon points="94,108 110,98 126,108 126,128 110,138 94,128" stroke="#38BDF8" stroke-width="1.6" fill="rgba(56,189,248,0.1)"/>
      <circle cx="90" cy="88" r="3.4" fill="#E0F2FE"/>
    </svg>`
};

let doorEnterTimer = null;

function renderHomeDoors() {
  const grid = document.getElementById("doorsGrid");
  if (!grid) return;

  grid.innerHTML = ARCH_DOORS.map(
    (door) => `
    <button
      type="button"
      class="door-item"
      role="listitem"
      data-door-id="${door.id}"
      data-finish="${door.finish}"
      data-door-target="${door.targetView}"
      aria-label="Open ${door.title}: ${door.tagline}"
    >
      <div class="door-frame">
        <div class="door-portal" aria-hidden="true"></div>
        <div class="door-hinges" aria-hidden="true">
          <span class="door-hinge"></span>
          <span class="door-hinge"></span>
          <span class="door-hinge"></span>
        </div>
        <div class="door-leaf">
          <div class="door-emblem" aria-hidden="true">${DOOR_EMBLEMS[door.id] || ""}</div>
          <span class="door-nameplate">${door.title}</span>
          <div class="door-circuit-panel" aria-hidden="true">${DOOR_CIRCUITS[door.id] || ""}</div>
          <div class="door-hardware" aria-hidden="true">
            <div class="door-escutcheon">
              <span class="door-lever"></span>
            </div>
            <div class="door-keyhole-plate">
              <span class="door-keyhole-slot"></span>
            </div>
          </div>
        </div>
      </div>
      <span class="door-threshold" aria-hidden="true"></span>
    </button>`
  ).join("");

  // Keep ALL 5 doors visible side-by-side at all times; click swings chosen door open & enters section
  grid.querySelectorAll("[data-door-target]").forEach((btn) => {
    btn.addEventListener("touchstart", () => {
      grid.querySelectorAll(".door-item.is-peeking").forEach((el) => {
        if (el !== btn) el.classList.remove("is-peeking");
      });
      btn.classList.add("is-peeking");
    }, { passive: true });

    const clearPeek = () => {
      if (!btn.classList.contains("is-opening")) {
        btn.classList.remove("is-peeking");
      }
    };
    btn.addEventListener("touchcancel", clearPeek, { passive: true });
    btn.addEventListener("mouseleave", clearPeek, { passive: true });

    btn.addEventListener("click", () => {
      const targetView = btn.getAttribute("data-door-target");
      if (!targetView) return;

      grid.querySelectorAll(".door-item.is-opening, .door-item.is-peeking").forEach((el) => {
        el.classList.remove("is-opening", "is-peeking");
      });
      btn.classList.add("is-opening");

      if (doorEnterTimer) clearTimeout(doorEnterTimer);
      doorEnterTimer = setTimeout(() => {
        switchView(targetView);
        setTimeout(() => btn.classList.remove("is-opening", "is-peeking"), 360);
      }, 540);
    });
  });
}

function initHomeDoors() {
  renderHomeDoors();
  document.getElementById("heroScrollCue")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("doorsSection")?.scrollIntoView({ behavior: "smooth" });
  });
}

function initApp() {
  initAntiCopyProtection();
  initBackToAdminPill();
  initHiddenAdminLogoTrigger();
  initBackToDoorsButtons();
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
  initHomeLogoIntro();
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
