/**
 * Arivex Studio — Mobile-App Luxury Multi-View Controller
 * - Zero WhatsApp: Phone (tel:) + Instagram ONLY
 * - FormSubmit AJAX direct email notifications (configurable in Admin Settings)
 * - Secret Admin-Only Mode (passcode: arivex2026) hides Edit / Add / Delete controls from visitors
 * - Full English / Tamil (தமிழ்) switcher
 */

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
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
};

const VIEW_ORDER = ["home", "services", "portfolio", "team", "contact"];
const VIEW_STORAGE_KEY = "arivex_active_view";
const CONTACT_STORAGE_KEY = "arivex_contact_info";
const PROJECTS_STORAGE_KEY = "arivex_user_projects";
const LANG_STORAGE_KEY = "arivex_lang";
const ADMIN_SESSION_KEY = "arivex_admin_mode";
const sessionMediaCache = {};

let activeView = "home";
let viewLeaveTimer = null;
let currentLang = "en";
let isAdmin = false;

/* ============================================================
   FULL ENGLISH / TAMIL (தமிழ்) TRANSLATION DICTIONARY
   ============================================================ */
const I18N = {
  en: {
    navHome: "Home",
    navServices: "Services",
    navPortfolio: "Portfolio",
    navTeam: "Team",
    navContact: "Contact",
    settingsTitle: "Settings",
    languageLabel: "Language",
    adminAccess: "Admin Access",
    adminActive: "Admin Mode Active",
    notifyEmailLabel: "Notification Email",
    unlockBtn: "Unlock",
    saveEmailBtn: "Save Email",
    exitAdmin: "Exit Admin Mode",
    wrongPasscode: "Incorrect passcode.",
    emailSaved: "Notification email saved.",
    invalidEmail: "Enter a valid email address.",
    exploreServices: "Explore Services",
    servicesHeading: 'Our <span class="gold-gradient-text">Services</span>',
    portfolioHeading: 'Selected <span class="gold-gradient-text">Work</span>',
    teamHeading: 'The <span class="gold-gradient-text">Team</span>',
    contactHeading: 'Let’s Create <span class="gold-gradient-text">Together</span>',
    exploreCategory: "Explore Category",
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
        desc: "Bespoke websites, dashboards, and iOS/Android apps built for speed, clarity, and lasting performance.",
        highlights: ["Responsive Websites", "Mobile Apps", "Custom Dashboards"]
      },
      "ai-video": {
        title: "AI Video Generation",
        desc: "Cinematic commercial films and product reveals directed end-to-end with Google Flow.",
        highlights: ["Google Flow Cinema", "Product Reveals", "Brand Teasers"]
      },
      "video-editing": {
        title: "Video Editing",
        desc: "Precision cutting, filmic color grading, sound design, and high-retention social edits.",
        highlights: ["Color Grading", "Reels & Ads", "Sound Design"]
      },
      "photo-editing": {
        title: "Photo Editing",
        desc: "Editorial retouching, luxury product compositing, and studio-grade color finishing.",
        highlights: ["Portrait Retouching", "Product Compositing", "Tone Grading"]
      }
    },
    roles: {
      "Web & App Development": "Web & App Development",
      "AI Video Generation": "AI Video Generation",
      "Video Editing": "Video Editing",
      "Photo Editing": "Photo Editing"
    },
    focuses: {
      "Full-Stack Architecture & UI": "Full-Stack Architecture & UI",
      "Mobile Apps & Systems": "Mobile Apps & Systems",
      "Google Flow Direction": "Google Flow Direction",
      "Pacing, VFX & Grading": "Pacing, VFX & Grading",
      "Retouching & Finishing": "Retouching & Finishing"
    },
    labelPhone: "Phone",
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
    formBrief: "Brief",
    sendInquiry: "Send Inquiry",
    sendingInquiry: "Sending...",
    inquirySuccess: "Inquiry Sent! Our team will contact you shortly.",
    inquiryError: "Could not send right now. Please try calling or messaging on Instagram.",
    phName: "Your name",
    phEmail: "you@domain.com",
    phBrief: "Project scope & timeline...",
    phProjTitle: "e.g. Luxury Brand Launch",
    phProjDesc: "Briefly describe what you built or created..."
  },
  ta: {
    navHome: "முகப்பு",
    navServices: "சேவைகள்",
    navPortfolio: "படைப்புகள்",
    navTeam: "குழு",
    navContact: "தொடர்புக்கு",
    settingsTitle: "அமைப்புகள்",
    languageLabel: "மொழி",
    adminAccess: "நிர்வாக அணுகல்",
    adminActive: "நிர்வாக முறை இயக்கத்தில்",
    notifyEmailLabel: "அறிவிப்பு மின்னஞ்சல்",
    unlockBtn: "திற",
    saveEmailBtn: "மின்னஞ்சலைச் சேமி",
    exitAdmin: "நிர்வாக முறையிலிருந்து வெளியேறு",
    wrongPasscode: "தவறான கடவுச்சொல்.",
    emailSaved: "அறிவிப்பு மின்னஞ்சல் சேமிக்கப்பட்டது.",
    invalidEmail: "சரியான மின்னஞ்சலை உள்ளிடவும்.",
    exploreServices: "சேவைகளைப் பார்க்க",
    servicesHeading: 'எங்கள் <span class="gold-gradient-text">சேவைகள்</span>',
    portfolioHeading: 'தேர்ந்தெடுத்த <span class="gold-gradient-text">படைப்புகள்</span>',
    teamHeading: 'எங்கள் <span class="gold-gradient-text">குழு</span>',
    contactHeading: 'இணைந்து <span class="gold-gradient-text">உருவாக்குவோம்</span>',
    exploreCategory: "பிரிவைப் பார்க்க",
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
        desc: "வேகமான, நவீன இணையதளங்கள், டாஷ்போர்டுகள் மற்றும் iOS/Android செயலிகளை வடிவமைத்து உருவாக்குகிறோம்.",
        highlights: ["பதிலளிக்கக்கூடிய இணையதளங்கள்", "மொபைல் செயலிகள்", "தனிப்பயன் டாஷ்போர்டுகள்"]
      },
      "ai-video": {
        title: "AI வீடியோ உருவாக்கம்",
        desc: "Google Flow மூலம் சினிமா தர விளம்பரப் படங்கள் மற்றும் தயாரிப்பு அறிமுக வீடியோக்களை உருவாக்குகிறோம்.",
        highlights: ["Google Flow சினிமா", "தயாரிப்பு அறிமுகம்", "பிராண்ட் டீசர்கள்"]
      },
      "video-editing": {
        title: "வீடியோ எடிட்டிங்",
        desc: "துல்லியமான கட்டிங், சினிமா வண்ணத் திருத்தம், ஒலி வடிவமைப்பு மற்றும் கவரும் சமூக ஊடக எடிட்கள்.",
        highlights: ["வண்ணத் திருத்தம்", "ரீல்ஸ் & விளம்பரங்கள்", "ஒலி வடிவமைப்பு"]
      },
      "photo-editing": {
        title: "ஃபோட்டோ எடிட்டிங்",
        desc: "தொழில்முறை புகைப்படச் சீரமைப்பு, தயாரிப்பு வடிவமைப்பு மற்றும் ஸ்டுடியோ தர வண்ண மெருகூட்டல்.",
        highlights: ["போர்ட்ரெய்ட் ரீடச்சிங்", "தயாரிப்பு வடிவமைப்பு", "வண்ண மெருகூட்டல்"]
      }
    },
    roles: {
      "Web & App Development": "இணையதளம் & செயலி உருவாக்கம்",
      "AI Video Generation": "AI வீடியோ உருவாக்கம்",
      "Video Editing": "வீடியோ எடிட்டிங்",
      "Photo Editing": "ஃபோட்டோ எடிட்டிங்"
    },
    focuses: {
      "Full-Stack Architecture & UI": "ஃபுல்-ஸ்டாக் & UI வடிவமைப்பு",
      "Mobile Apps & Systems": "மொபைல் செயலிகள் & சிஸ்டம்ஸ்",
      "Google Flow Direction": "Google Flow இயக்கம்",
      "Pacing, VFX & Grading": "எடிட்டிங், VFX & கலர் கிரேடிங்",
      "Retouching & Finishing": "ரீடச்சிங் & ஃபினிஷிங்"
    },
    labelPhone: "தொலைபேசி",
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
    formBrief: "விவரம்",
    sendInquiry: "செய்தி அனுப்பவும்",
    sendingInquiry: "அனுப்புகிறது...",
    inquirySuccess: "கோரிக்கை அனுப்பப்பட்டது! எங்கள் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.",
    inquiryError: "தற்போது அனுப்ப முடியவில்லை. தொலைபேசி அல்லது இன்ஸ்டாகிராம் மூலம் தொடர்பு கொள்ளவும்.",
    phName: "உங்கள் பெயர்",
    phEmail: "you@domain.com",
    phBrief: "திட்ட விவரம் மற்றும் கால அவகாசம்...",
    phProjTitle: "எ.கா. பிராண்ட் அறிமுக இணையதளம்",
    phProjDesc: "உங்கள் திட்டத்தைப் பற்றி சுருக்கமாக எழுதுங்கள்..."
  }
};

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function getCategoryLabel(cat) {
  const map = {
    "All": "catAll",
    "Websites & Apps": "catWeb",
    "AI Videos": "catAi",
    "Video Editing": "catEdit",
    "Photo Editing": "catPhoto"
  };
  return t(map[cat] || cat);
}

/* ============================================================
   SECRET ADMIN-ONLY MODE (Locked by Default)
   ============================================================ */
function readAdminSession() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

function setAdminMode(enabled) {
  isAdmin = Boolean(enabled);
  try {
    if (isAdmin) sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
    else sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch { /* ignore */ }

  const lockBox = document.getElementById("adminLockBox");
  const activeBox = document.getElementById("adminActiveBox");
  const editToggle = document.getElementById("editContactToggle");
  const editor = document.getElementById("contactEditor");
  const displayList = document.getElementById("contactDisplayList");
  const emailInput = document.getElementById("adminNotifyEmail");

  if (lockBox) lockBox.hidden = isAdmin;
  if (activeBox) activeBox.hidden = !isAdmin;
  if (editToggle) editToggle.hidden = !isAdmin;

  if (isAdmin && emailInput) {
    emailInput.value = loadContactInfo().notifyEmail;
  }

  if (!isAdmin) {
    if (editor) editor.hidden = true;
    if (displayList) displayList.hidden = false;
    if (editToggle) editToggle.setAttribute("aria-expanded", "false");
    closeAddProjectModal();
  }

  // Re-render Portfolio so '+ Add Project' & Delete buttons strictly obey Admin Mode
  renderPortfolioContent();
}

function initAdminAccess() {
  const unlockForm = document.getElementById("adminUnlockForm");
  const passInput = document.getElementById("adminPasscodeInput");
  const errorEl = document.getElementById("adminError");
  const emailForm = document.getElementById("adminEmailForm");
  const emailInput = document.getElementById("adminNotifyEmail");
  const emailStatus = document.getElementById("adminEmailStatus");
  const exitBtn = document.getElementById("exitAdminBtn");

  unlockForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = (passInput?.value || "").trim();
    if (entered === ADMIN_PASSCODE) {
      if (errorEl) errorEl.textContent = "";
      if (passInput) passInput.value = "";
      setAdminMode(true);
    } else {
      if (errorEl) errorEl.textContent = t("wrongPasscode");
      if (passInput) passInput.value = "";
    }
  });

  emailForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = (emailInput?.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      if (emailStatus) emailStatus.textContent = t("invalidEmail");
      return;
    }
    const info = loadContactInfo();
    info.notifyEmail = val;
    saveContactInfo(info);
    if (emailStatus) {
      emailStatus.textContent = t("emailSaved");
      setTimeout(() => { emailStatus.textContent = ""; }, 3000);
    }
  });

  exitBtn?.addEventListener("click", () => {
    setAdminMode(false);
  });

  setAdminMode(readAdminSession());
}

/* ============================================================
   CONTACT INFO — Phone (tel:) & Instagram + Notification Email
   ============================================================ */
function loadContactInfo() {
  const defaults = {
    phone: AGENCY_CONFIG.phoneDisplay || AGENCY_CONFIG.phoneNumber || "+91 00000 00000",
    instagram: AGENCY_CONFIG.instagramHandle || "@your_instagram_id",
    notifyEmail: AGENCY_CONFIG.notifyEmail || "your-email@gmail.com"
  };
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      phone: parsed.phone || defaults.phone,
      instagram: parsed.instagram || defaults.instagram,
      notifyEmail: parsed.notifyEmail || defaults.notifyEmail
    };
  } catch {
    return defaults;
  }
}

function saveContactInfo(info) {
  try {
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(info));
  } catch { /* ignore */ }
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
  const telHref = `tel:${(info.phone || "").replace(/[^\d+]/g, "")}`;

  document.querySelectorAll(".js-phone-link").forEach((a) => a.setAttribute("href", telHref));
  document.querySelectorAll(".js-instagram-link").forEach((a) => a.setAttribute("href", ig.url));

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("phoneDisplay", info.phone);
  setText("footerPhone", info.phone);
  setText("instagramHandle", ig.handle);
  setText("footerInstagram", ig.handle);
  setText("currentYear", new Date().getFullYear());
}

function initContactEditor() {
  const toggleBtn = document.getElementById("editContactToggle");
  const toggleLabel = document.getElementById("editToggleLabel");
  const displayList = document.getElementById("contactDisplayList");
  const editor = document.getElementById("contactEditor");
  const cancelBtn = document.getElementById("cancelEditContact");
  const status = document.getElementById("contactSaveStatus");

  const inputPhone = document.getElementById("editPhone");
  const inputIg = document.getElementById("editInstagram");
  if (!toggleBtn || !editor || !displayList) return;

  const setEditing = (isEditing) => {
    displayList.hidden = isEditing;
    editor.hidden = !isEditing;
    toggleBtn.setAttribute("aria-expanded", String(isEditing));
    if (toggleLabel) toggleLabel.textContent = isEditing ? t("closeEditor") : t("editBtn");
    if (isEditing) {
      const info = loadContactInfo();
      inputPhone.value = info.phone;
      inputIg.value = info.instagram;
      if (status) status.textContent = "";
    }
  };

  setEditing(false);

  toggleBtn.addEventListener("click", () => {
    if (!isAdmin) return;
    setEditing(editor.hidden);
  });
  cancelBtn?.addEventListener("click", () => setEditing(false));

  editor.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    const current = loadContactInfo();
    const updated = {
      phone: inputPhone.value.trim() || "+91 00000 00000",
      instagram: inputIg.value.trim() || "@your_instagram_id",
      notifyEmail: current.notifyEmail
    };
    saveContactInfo(updated);
    applyContactLinks();
    setEditing(false);
    if (status) {
      status.textContent = t("savedStatus");
      setTimeout(() => { status.textContent = ""; }, 3200);
    }
  });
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
  renderFilterTabs();
  renderPortfolioContent();
  renderTeam();
}

function initSettingsMenu() {
  const wrap = document.getElementById("settingsWrap");
  const btn = document.getElementById("settingsBtn");
  const panel = document.getElementById("settingsPanel");

  const setOpen = (open) => {
    btn?.setAttribute("aria-expanded", String(open));
    panel?.classList.toggle("open", open);
    panel?.setAttribute("aria-hidden", String(!open));
  };

  btn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!panel.classList.contains("open"));
  });

  document.addEventListener("click", (e) => {
    if (wrap && !wrap.contains(e.target)) setOpen(false);
  });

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

  document.querySelectorAll(".app-tab").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-view-target") === targetView);
  });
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
      if (trigger.classList.contains("app-tab")) spawnNavSparkleBurst(trigger);
      switchView(target);
    });
  });

  const initialView = readSavedView();
  if (initialView !== "home") switchView(initialView, { animate: false });
}

/* ============================================================
   SERVICES
   ============================================================ */
function renderServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;

  grid.innerHTML = SERVICES.map((service, idx) => {
    const loc = (I18N[currentLang] && I18N[currentLang].services[service.id]) || null;
    const title = loc ? loc.title : service.title;
    const desc = loc ? loc.desc : service.description;
    const highlights = loc ? loc.highlights : service.highlights;
    return `
    <article class="service-card" style="--d: ${60 + idx * 90}ms">
      <div class="service-icon" aria-hidden="true">${ICONS[service.icon] || ICONS.sparkles}</div>
      <h3 class="service-title">${title}</h3>
      <p class="service-desc">${desc}</p>
      <ul class="service-list">
        ${highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <button type="button" class="service-link" data-filter-jump="${service.category}">
        <span>${t("exploreCategory")}</span>
        ${ICONS["arrow-right"]}
      </button>
    </article>`;
  }).join("");

  grid.querySelectorAll("[data-filter-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter-jump");
      if (cat) setActiveCategory(cat);
      switchView("portfolio");
    });
  });
}

/* ============================================================
   PORTFOLIO (Add / Delete Strictly Admin-Only)
   ============================================================ */
let activeCategory = "All";

function loadUserProjects() {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveUserProjects(list) {
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function getAllPortfolioItems() {
  return [...loadUserProjects(), ...PORTFOLIO_ITEMS];
}

function getMediaSrc(item) {
  if (item.mediaType === "session-video" && sessionMediaCache[item.id]) {
    return sessionMediaCache[item.id];
  }
  return item.mediaData || item.image || "";
}

function renderFilterTabs() {
  const tabsEl = document.getElementById("filterTabs");
  if (!tabsEl) return;

  tabsEl.innerHTML = PORTFOLIO_CATEGORIES.map((category) => {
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
  const actionBar = document.getElementById("categoryActionBar");
  if (!container) return;

  // '+ Add Project' bar appears ONLY inside specific category tabs AND ONLY in Admin Mode
  if (actionBar) {
    if (!isAdmin || activeCategory === "All") {
      actionBar.hidden = true;
      actionBar.innerHTML = "";
    } else {
      actionBar.hidden = false;
      actionBar.innerHTML = `
        <span class="category-action-label">${getCategoryLabel(activeCategory)}</span>
        <button type="button" class="btn btn-gold btn-sm ripple-btn" id="categoryAddBtn">
          <span class="btn-icon" aria-hidden="true">${ICONS.plus}</span>
          <span>${t("addProject")}</span>
        </button>`;
      actionBar.querySelector("#categoryAddBtn")?.addEventListener("click", () => {
        openAddProjectModal(activeCategory);
      });
      bindClickRipples(actionBar);
    }
  }

  const allItems = getAllPortfolioItems();
  const filtered =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  if (!filtered.length) {
    const heading =
      activeCategory === "All"
        ? t("noProjectsAll")
        : `${t("noProjectsIn")} ${getCategoryLabel(activeCategory)}`;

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
              ${
                isAdmin && item.isUserProject
                  ? `<button type="button" class="project-delete-btn" data-delete-id="${item.id}" aria-label="Delete project">${ICONS.trash}</button>`
                  : ""
              }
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

  container.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isAdmin) return;
      const id = btn.getAttribute("data-delete-id");
      const remaining = loadUserProjects().filter((p) => p.id !== id);
      if (sessionMediaCache[id]) {
        URL.revokeObjectURL(sessionMediaCache[id]);
        delete sessionMediaCache[id];
      }
      saveUserProjects(remaining);
      renderPortfolioContent();
    });
  });

  bindClickRipples(container);
}

/* ============================================================
   ADD PROJECT MODAL (Admin Only)
   ============================================================ */
let pendingUpload = null;

function openAddProjectModal(preselectedCategory) {
  if (!isAdmin) return;
  const modal = document.getElementById("addProjectModal");
  if (!modal) return;
  const catSelect = document.getElementById("projCategory");
  const chosen = preselectedCategory && preselectedCategory !== "All" ? preselectedCategory : activeCategory;
  if (catSelect && chosen !== "All") catSelect.value = chosen;
  document.getElementById("addProjectFeedback").textContent = "";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeAddProjectModal() {
  const modal = document.getElementById("addProjectModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function compressImageToDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1000;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function initAddProjectModal() {
  const closeBtn = document.getElementById("closeAddProjectBtn");
  const cancelBtn = document.getElementById("cancelAddProjectBtn");
  const backdrop = document.getElementById("addProjectBackdrop");
  const form = document.getElementById("addProjectForm");
  const fileInput = document.getElementById("projFile");
  const fileLabel = document.getElementById("fileDropLabel");
  const preview = document.getElementById("uploadPreview");
  const feedback = document.getElementById("addProjectFeedback");
  if (!form) return;

  const resetUpload = () => {
    pendingUpload = null;
    if (fileInput) fileInput.value = "";
    if (fileLabel) fileLabel.textContent = t("chooseFile");
    if (preview) {
      preview.hidden = true;
      preview.innerHTML = "";
    }
  };

  closeBtn?.addEventListener("click", closeAddProjectModal);
  cancelBtn?.addEventListener("click", closeAddProjectModal);
  backdrop?.addEventListener("click", closeAddProjectModal);

  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) { resetUpload(); return; }

    if (fileLabel) fileLabel.textContent = file.name;
    feedback.classList.remove("error");

    if (file.type.startsWith("image/")) {
      const dataUrl = await compressImageToDataUrl(file);
      pendingUpload = { type: "image", dataUrl };
      preview.hidden = false;
      preview.innerHTML = `<img src="${dataUrl}" alt="Preview" />`;
    } else if (file.type.startsWith("video/")) {
      const objUrl = URL.createObjectURL(file);
      preview.hidden = false;
      preview.innerHTML = `<video src="${objUrl}" controls muted playsinline></video>`;
      if (file.size <= 2 * 1024 * 1024) {
        const dataUrl = await readFileAsDataUrl(file);
        pendingUpload = { type: "video", dataUrl };
        feedback.textContent = "";
      } else {
        pendingUpload = { type: "session-video", objectUrl: objUrl };
        feedback.textContent = "Large video attached for this session. Use a video link for permanent playback.";
      }
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    const title = document.getElementById("projTitle").value.trim();
    const category = document.getElementById("projCategory").value;
    const description = document.getElementById("projDesc").value.trim();
    let liveUrl = document.getElementById("projUrl").value.trim();

    feedback.classList.remove("error");
    if (!title || !description) {
      feedback.classList.add("error");
      feedback.textContent = "Please enter both a Project Title and Description.";
      return;
    }

    if (liveUrl && !/^https?:\/\//i.test(liveUrl)) liveUrl = `https://${liveUrl}`;

    const id = `proj-${Date.now()}`;
    const newProject = {
      id,
      title,
      category,
      tag: category,
      client: "Arivex Studio",
      year: String(new Date().getFullYear()),
      description,
      overview: description,
      liveUrl,
      isUserProject: true,
      mediaType: pendingUpload ? pendingUpload.type : "none",
      mediaData: pendingUpload && pendingUpload.dataUrl ? pendingUpload.dataUrl : ""
    };

    if (pendingUpload?.type === "session-video" && pendingUpload.objectUrl) {
      sessionMediaCache[id] = pendingUpload.objectUrl;
    }

    const list = loadUserProjects();
    list.unshift(newProject);
    if (!saveUserProjects(list)) {
      feedback.classList.add("error");
      feedback.textContent = "Storage limit reached. Try a smaller image or live URL.";
      return;
    }

    if (activeCategory !== "All" && activeCategory !== category) setActiveCategory(category);
    else renderPortfolioContent();

    form.reset();
    resetUpload();
    closeAddProjectModal();
  });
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
    <article class="team-card" style="--d: ${60 + idx * 85}ms">
      <div class="team-card-inner">
        <div class="team-crest" aria-hidden="true">
          <span class="team-monogram">${member.monogram}</span>
          <span class="team-crest-icon">${ICONS[member.icon] || ICONS.sparkles}</span>
        </div>
        <h3 class="team-name">${member.name}</h3>
        <span class="team-role-pill">${roleLabel}</span>
        <div class="team-divider" aria-hidden="true"></div>
        <p class="team-focus">${focusLabel}</p>
      </div>
    </article>`;
  }).join("");
}

/* ============================================================
   CANVAS 1: HOME — Monochrome Crystal 3D Dot-Matrix Ripple
   ============================================================ */
function initHomeCursorGlow() {
  const canvas = document.getElementById("homeCursorCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1;
  let targetX = 0, targetY = 0, smX = 0, smY = 0;
  let active = false, t = 0;
  const ripples = [];
  const spacing = 42;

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

  window.addEventListener("mousemove", (e) => {
    if (activeView !== "home") return;
    const rect = canvas.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;
    active = true;
  }, { passive: true });

  window.addEventListener("click", (e) => {
    if (activeView !== "home") return;
    const rect = canvas.getBoundingClientRect();
    ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 0, life: 1 });
  });

  const render = () => {
    if (activeView === "home") {
      t += 0.025;
      smX += (targetX - smX) * 0.12;
      smY += (targetY - smY) * 0.12;

      ctx.clearRect(0, 0, w, h);

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 8;
        ripples[i].life -= 0.022;
        if (ripples[i].life <= 0) ripples.splice(i, 1);
      }

      if (active) {
        const spot = ctx.createRadialGradient(smX, smY, 6, smX, smY, 260);
        spot.addColorStop(0, "rgba(255, 255, 255, 0.13)");
        spot.addColorStop(0.35, "rgba(246, 236, 208, 0.06)");
        spot.addColorStop(1, "transparent");
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, w, h);
      }

      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const ox = (w - (cols - 1) * spacing) * 0.5;
      const oy = (h - (rows - 1) * spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        const baseY = oy + r * spacing;
        for (let c = 0; c < cols; c++) {
          const baseX = ox + c * spacing;
          const dx = baseX - smX;
          const dy = baseY - smY;
          const dist = Math.hypot(dx, dy);

          let lift = 0, boost = 0;
          if (active && dist < 210) {
            const norm = 1 - dist / 210;
            lift = Math.sin(dist * 0.055 - t * 3.2) * norm * 7;
            boost = norm * norm;
          }

          for (const rp of ripples) {
            const rd = Math.abs(Math.hypot(baseX - rp.x, baseY - rp.y) - rp.r);
            if (rd < 48) {
              const inf = (1 - rd / 48) * rp.life;
              lift += inf * 9;
              boost = Math.max(boost, inf * 0.9);
            }
          }

          const px = baseX + (dist > 1 ? (dx / dist) * lift * 0.8 : 0);
          const py = baseY + (dist > 1 ? (dy / dist) * lift * 0.8 : 0);
          const radius = 1.05 + boost * 2.1;
          const alpha = 0.13 + boost * 0.72;

          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fillStyle = boost > 0.35
            ? `rgba(255, 250, 236, ${Math.min(0.95, alpha)})`
            : `rgba(218, 222, 230, ${alpha})`;
          ctx.fill();
        }
      }

      for (const rp of ripples) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 250, 236, ${rp.life * 0.25})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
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
  document.getElementById("modalInquireBtn")?.addEventListener("click", () => {
    closeProjectModal();
    switchView("contact");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeAddProjectModal();
    }
  });
}

/* ============================================================
   INQUIRY FORM — Zero-Backend FormSubmit AJAX Email Notification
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
    setErr("detailsError", details.length < 8 ? "Add a short brief." : "");
    return valid;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = getFields();
    feedback.classList.remove("error");

    if (!validate(data)) {
      feedback.classList.add("error");
      feedback.textContent = "Please complete the highlighted fields.";
      return;
    }

    const notifyEmail = (loadContactInfo().notifyEmail || AGENCY_CONFIG.notifyEmail || "").trim();
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(notifyEmail)}`;

    const btnTextSpan = submitBtn?.querySelector("span[data-i18n]");
    if (submitBtn) submitBtn.disabled = true;
    if (btnTextSpan) btnTextSpan.textContent = t("sendingInquiry");
    feedback.textContent = "";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          service: data.service,
          message: data.details,
          _subject: `New Arivex Studio Inquiry — ${data.service}`,
          _captcha: "false",
          _template: "table"
        })
      });

      if (!response.ok) throw new Error("FormSubmit request failed");
      feedback.textContent = t("inquirySuccess");
      form.reset();
    } catch {
      feedback.classList.add("error");
      feedback.textContent = t("inquiryError");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (btnTextSpan) btnTextSpan.textContent = t("sendInquiry");
    }
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initAntiCopyProtection();
  hydrateIcons();
  applyContactLinks();
  renderServices();
  renderFilterTabs();
  renderPortfolioContent();
  renderTeam();
  initViewSwitcher();
  initModalEvents();
  initAddProjectModal();
  initContactEditor();
  initContactForm();
  initSettingsMenu();
  initAdminAccess();
  initHomeCursorGlow();
  initPortfolioCanvas();
  initContactCanvas();
  bindClickRipples(document);
});
