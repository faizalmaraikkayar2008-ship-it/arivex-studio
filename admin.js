/**
 * Arivex Studio — Standalone Founder Admin Portal Controller
 * Syncs Portfolio Projects, Contact Details, Notification Email & Inquiries
 * with the public site (index.html) via shared localStorage keys.
 */

const ADMIN_SESSION_KEY = "arivex_admin_active";
const ADMIN_PASS_STORAGE_KEY = "arivex_admin_passcode";
const CATEGORIES_STORAGE_KEY = "arivex_custom_categories";
const CONTACT_STORAGE_KEY = "arivex_contact_info";
const INQUIRIES_STORAGE_KEY = "arivex_inquiries";

const EYE_OPEN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

const MAX_PORTFOLIO_ITEMS = 20;

let activeFilter = "All";
let pendingUploads = [];
let toastTimer = null;
let cloudProjects = [];
let cloudUnsubscribe = null;
let cloudSyncReady = false;
let cloudContact = null;
let contactUnsubscribe = null;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message, isError = false) {
  const toast = document.getElementById("adminToast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}

/* ============================================================
   AUTH / PASSCODE STORAGE
   ============================================================ */
function getPasscode() {
  try {
    return localStorage.getItem(ADMIN_PASS_STORAGE_KEY) || ADMIN_PASSCODE;
  } catch {
    return ADMIN_PASSCODE;
  }
}

function savePasscode(nextPass) {
  try { localStorage.setItem(ADMIN_PASS_STORAGE_KEY, nextPass); } catch { /* ignore */ }
}

function isLoggedIn() {
  try { return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true"; } catch { return false; }
}

function setSession(active) {
  try {
    if (active) sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
    else sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch { /* ignore */ }
}

/* ============================================================
   SHARED DATA HELPERS (Synced with index.html)
   ============================================================ */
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

function saveCustomCategories(list) {
  try { localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(list)); } catch { /* ignore */ }
}

function getAllCategories() {
  const base = typeof PORTFOLIO_CATEGORIES !== "undefined" ? PORTFOLIO_CATEGORIES : ["All"];
  const seen = new Set(base.map((c) => c.toLowerCase()));
  const merged = [...base];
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

function renderCategoryPills() {
  const pillsEl = document.getElementById("projectFilterPills");
  if (!pillsEl) return;

  const customSet = new Set(loadCustomCategories().map((c) => c.toLowerCase()));
  const cats = getAllCategories();
  if (!cats.includes(activeFilter)) activeFilter = "All";

  pillsEl.innerHTML = cats
    .map((cat) => {
      const isCustom = customSet.has(cat.toLowerCase());
      const activeCls = cat === activeFilter ? " active" : "";
      const rmBtn = isCustom
        ? `<button type="button" class="pill-remove-btn" data-remove-cat="${escapeHtml(cat)}" aria-label="Remove ${escapeHtml(cat)}">&times;</button>`
        : "";
      return `<span class="filter-pill-wrap${activeCls}">
        <button type="button" class="filter-pill${activeCls}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
        ${rmBtn}
      </span>`;
    })
    .join("");

  pillsEl.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeFilter = pill.getAttribute("data-cat") || "All";
      renderCategoryPills();
      updateUploadVisibility();
      renderProjects();
    });
  });

  pillsEl.querySelectorAll("[data-remove-cat]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const target = btn.getAttribute("data-remove-cat");
      const remaining = loadCustomCategories().filter((c) => c.toLowerCase() !== target.toLowerCase());
      saveCustomCategories(remaining);
      if (activeFilter.toLowerCase() === target.toLowerCase()) activeFilter = "All";
      renderCategoryPills();
      updateUploadVisibility();
      renderProjects();
      showToast(`Removed category "${target}".`);
    });
  });
}

function updateUploadVisibility() {
  const uploadCard = document.getElementById("addProjectCard");
  const grid = document.getElementById("portfolioManagerGrid");
  const badge = document.getElementById("uploadCategoryBadge");
  const nameEl = document.getElementById("uploadCategoryName");
  const heading = document.getElementById("publishedHeading");
  const sub = document.getElementById("publishedSub");

  const isAll = activeFilter === "All";
  if (uploadCard) uploadCard.hidden = isAll;
  if (grid) grid.classList.toggle("is-all-view", isAll);

  if (!isAll) {
    if (badge) badge.textContent = activeFilter;
    if (nameEl) nameEl.textContent = activeFilter;
  }

  if (heading) heading.textContent = isAll ? "All Uploaded Projects" : `${activeFilter} Projects`;
  if (sub) {
    sub.textContent = isAll
      ? "Showing uploaded projects across all categories. Pick a specific category above to add new work."
      : `Manage or delete projects published under ${activeFilter}.`;
  }
}

function loadProjects() {
  return cloudProjects;
}

function setCloudStatus(text, state = "loading") {
  const pill = document.getElementById("cloudStatusPill");
  if (!pill) return;
  pill.textContent = text;
  pill.classList.remove("is-ok", "is-err");
  if (state === "ok") pill.classList.add("is-ok");
  if (state === "err") pill.classList.add("is-err");
}

function initCloudProjects() {
  if (window.location.protocol === "file:") {
    setCloudStatus("Open via http/https (file:// blocks Firebase)", "err");
    return;
  }

  const connect = () => {
    if (!window.ArivexCloud || cloudUnsubscribe) return;
    setCloudStatus("Cloud: Syncing...", "loading");
    cloudUnsubscribe = window.ArivexCloud.subscribeProjects(
      (items) => {
        cloudProjects = items;
        cloudSyncReady = true;
        setCloudStatus("Firebase Connected ✓", "ok");
        renderCategoryPills();
        renderProjects();
        renderStats();
      },
      (err) => {
        const code = err && err.code ? `[${err.code}] ` : "";
        const msg = `${code}${(err && err.message) || "Check Firestore Database & Rules."}`;
        setCloudStatus(`Firebase Error: ${err?.code || "blocked"}`, "err");
        console.warn("Firestore admin sync error:", err);
        showToast(`Firebase error: ${msg}`, true);
        alert(`Firebase Sync Error: ${msg}`);
      }
    );

    if (!contactUnsubscribe && window.ArivexCloud.subscribeContact) {
      contactUnsubscribe = window.ArivexCloud.subscribeContact(
        (data) => {
          if (data) {
            cloudContact = data;
            populateContactForms();
            renderStats();
          }
        },
        (err) => {
          const code = err && err.code ? `[${err.code}] ` : "";
          const msg = `${code}${(err && err.message) || "Check Firestore Rules for /settings/contact."}`;
          console.error("Firestore contact sync error:", err);
          showToast(`Contact sync error: ${msg}`, true);
          alert(`Contact Sync Error: ${msg}`);
        }
      );
    }
  };
  if (window.ArivexCloud) connect();
  else {
    window.addEventListener("arivex:firebase-ready", connect, { once: true });
    setTimeout(() => {
      if (!window.ArivexCloud) {
        setCloudStatus("Firebase CDN blocked or offline", "err");
      }
    }, 5000);
  }
}

function loadContactInfo() {
  const defaults = {
    phone1: AGENCY_CONFIG.phoneDisplay || AGENCY_CONFIG.phoneNumber || "+91 00000 00000",
    phone2: AGENCY_CONFIG.phoneDisplay2 || AGENCY_CONFIG.phoneNumber2 || "+91 00000 00001",
    phone3: AGENCY_CONFIG.phoneDisplay3 || AGENCY_CONFIG.phoneNumber3 || "+91 00000 00002",
    instagram: AGENCY_CONFIG.instagramHandle || "@your_instagram_id",
    notifyEmail: AGENCY_CONFIG.notifyEmail || "arivexstudio@gmail.com"
  };
  let localNotify = defaults.notifyEmail;
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.notifyEmail) localNotify = parsed.notifyEmail;
    }
  } catch { /* ignore */ }

  return {
    phone1: (cloudContact && (cloudContact.phone1 || cloudContact.phone)) || defaults.phone1,
    phone2: cloudContact && cloudContact.phone2 !== undefined ? cloudContact.phone2 : defaults.phone2,
    phone3: cloudContact && cloudContact.phone3 !== undefined ? cloudContact.phone3 : defaults.phone3,
    instagram: (cloudContact && (cloudContact.instagram || cloudContact.instagramId || cloudContact.insta)) || defaults.instagram,
    notifyEmail: localNotify
  };
}

function saveContactInfo(info) {
  try { localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(info)); } catch { /* ignore */ }
}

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
  try { localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(list)); } catch { /* ignore */ }
}

/* ============================================================
   EYE ICON PASSWORD TOGGLE
   ============================================================ */
function initEyeToggles() {
  document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.getAttribute("data-toggle-pass"));
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.setAttribute("aria-pressed", String(!showing));
      btn.setAttribute("aria-label", showing ? "Show passcode" : "Hide passcode");
      btn.innerHTML = showing ? EYE_OPEN_SVG : EYE_OFF_SVG;
    });
  });
}

/* ============================================================
   RENDER DASHBOARD
   ============================================================ */
function renderFounders() {
  const el = document.getElementById("foundersList");
  if (!el || typeof TEAM_MEMBERS === "undefined") return;
  el.innerHTML = TEAM_MEMBERS.map(
    (m) => `<span class="founder-chip"><b>${escapeHtml(m.monogram)}</b> ${escapeHtml(m.name)}</span>`
  ).join("");
}

function renderStats() {
  const projects = loadProjects();
  const inquiries = loadInquiries();
  const unread = inquiries.filter((i) => !i.read).length;
  const info = loadContactInfo();

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("statProjects", `${projects.length} / ${MAX_PORTFOLIO_ITEMS}`);
  setText("statUnread", String(unread));
  const phones = [info.phone1, info.phone2, info.phone3].filter(Boolean).join(" • ");
  setText("statPhone", phones || "—");
  setText("statInstagram", info.instagram);

  const counterEl = document.getElementById("portfolioLimitCounter");
  const warningEl = document.getElementById("portfolioLimitWarning");
  const submitBtn = document.getElementById("addProjectSubmitBtn");
  const fileInput = document.getElementById("projFile");
  const isFull = projects.length >= MAX_PORTFOLIO_ITEMS;

  if (counterEl) {
    counterEl.textContent = `Uploaded: ${projects.length} / ${MAX_PORTFOLIO_ITEMS}`;
    counterEl.classList.toggle("is-full", isFull);
  }
  if (warningEl) warningEl.hidden = !isFull;
  if (submitBtn) submitBtn.disabled = isFull;
  if (fileInput) fileInput.disabled = isFull;

  const badge = document.getElementById("tabUnreadBadge");
  if (badge) {
    badge.textContent = unread > 99 ? "99+" : String(unread);
    badge.hidden = unread === 0;
  }
}

function renderProjects() {
  const listEl = document.getElementById("projectsList");
  if (!listEl) return;

  const all = loadProjects();
  const filtered = activeFilter === "All" ? all : all.filter((p) => p.category === activeFilter);

  if (!filtered.length) {
    listEl.innerHTML = `<div class="empty-state">No projects found${activeFilter === "All" ? "" : ` in ${escapeHtml(activeFilter)}`}. Add your first project on the left.</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((item) => {
      const imgSrc = item.image || item.mediaData || "";
      const linkHref = item.link || item.liveUrl || "";
      const thumbHtml = imgSrc
        ? item.mediaType === "video"
          ? `<video src="${imgSrc}" muted playsinline preload="metadata"></video>`
          : `<img src="${imgSrc}" alt="${escapeHtml(item.title)}" />`
        : `<span>${escapeHtml(item.category)}</span>`;

      const viewCount = Math.max(0, Number(item.views) || 0);
      const viewLabel = viewCount === 1 ? "1 View" : `${viewCount.toLocaleString()} Views`;

      return `
      <article class="proj-item">
        <div class="proj-thumb">${thumbHtml}</div>
        <div class="proj-body">
          <div class="proj-meta-top">
            <span class="proj-cat">${escapeHtml(item.category)}</span>
            <span class="proj-views-pill" title="Live views from public visitors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              <span>${viewLabel}</span>
            </span>
          </div>
          <h3 class="proj-title">${escapeHtml(item.title)}</h3>
          <p class="proj-desc">${escapeHtml(item.description)}</p>
          <div class="proj-actions">
            ${
              linkHref
                ? `<a href="${escapeHtml(linkHref)}" class="btn btn-outline btn-xs" target="_blank" rel="noopener noreferrer">Open Link</a>`
                : ""
            }
            <button type="button" class="btn btn-danger btn-xs" data-del-proj="${escapeHtml(item.id)}">Delete</button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  listEl.querySelectorAll("[data-del-proj]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-del-proj");
      if (!window.ArivexCloud) {
        showToast("Cloud database is still loading. Please try again.", true);
        return;
      }
      btn.disabled = true;
      btn.textContent = "Deleting...";
      try {
        await window.ArivexCloud.deleteProject(id);
        showToast("Project deleted from cloud.");
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "Delete";
        showToast(`Delete failed: ${(err && err.message) || "Check Firestore rules."}`, true);
      }
    });
  });
}

function renderInbox() {
  const listEl = document.getElementById("inboxList");
  const markBtn = document.getElementById("markAllReadBtn");
  if (!listEl) return;

  const items = loadInquiries();
  const unread = items.filter((i) => !i.read).length;
  if (markBtn) markBtn.hidden = unread === 0;

  if (!items.length) {
    listEl.innerHTML = `<div class="empty-state">No client inquiries stored yet.</div>`;
    return;
  }

  listEl.innerHTML = items
    .map(
      (inq) => `
      <div class="inbox-item${inq.read ? "" : " unread"}">
        <button type="button" class="inbox-del" data-del-inq="${escapeHtml(inq.id)}" aria-label="Delete inquiry">&times;</button>
        <div class="inbox-top">
          <span class="inbox-name">${escapeHtml(inq.name)}</span>
          <span class="inbox-time">${escapeHtml(inq.timestamp)}</span>
        </div>
        <span class="inbox-service">${escapeHtml(inq.service)}</span>
        <p class="inbox-msg">${escapeHtml(inq.details)}</p>
        <a href="mailto:${encodeURIComponent(inq.email || "")}" class="inbox-email">${escapeHtml(inq.email)}</a>
      </div>`
    )
    .join("");

  listEl.querySelectorAll("[data-del-inq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-inq");
      saveInquiries(loadInquiries().filter((i) => i.id !== id));
      renderInbox();
      renderStats();
      showToast("Inquiry removed.");
    });
  });
}

function populateContactForms() {
  const info = loadContactInfo();
  const phone1El = document.getElementById("editPhone1");
  const phone2El = document.getElementById("editPhone2");
  const phone3El = document.getElementById("adminPhone3");
  const igEl = document.getElementById("editInstagram");
  const emailEl = document.getElementById("notifyEmail");
  if (phone1El) phone1El.value = info.phone1;
  if (phone2El) phone2El.value = info.phone2;
  if (phone3El) phone3El.value = info.phone3;
  if (igEl) igEl.value = info.instagram;
  if (emailEl) emailEl.value = info.notifyEmail;
}

function showDashboard({ fromPopstate = false } = {}) {
  document.getElementById("authGate").hidden = true;
  document.getElementById("dashboard").hidden = false;
  if (!fromPopstate) {
    try {
      if (window.history.state?.view !== "admin-dashboard") {
        window.history.pushState({ view: "admin-dashboard" }, "", "#dashboard");
      }
    } catch { /* ignore */ }
  }
  renderFounders();
  populateContactForms();
  renderCategoryPills();
  updateUploadVisibility();
  renderProjects();
  renderInbox();
  renderStats();
  initCloudProjects();
  startAdminPresence();
}

function showLogin({ fromPopstate = false } = {}) {
  stopAdminPresence();
  document.getElementById("dashboard").hidden = true;
  document.getElementById("authGate").hidden = false;
  if (!fromPopstate) {
    try {
      if (window.history.state?.view === "admin-dashboard") {
        window.history.back();
      }
    } catch { /* ignore */ }
  }
  const err = document.getElementById("loginError");
  if (err) err.textContent = "";
  const box = document.getElementById("physicsPassBox");
  const btn = document.getElementById("loginSubmitBtn");
  const label = document.getElementById("loginSubmitLabel");
  if (box) box.classList.remove("is-error", "is-success", "is-revealed");
  if (btn) btn.classList.remove("btn-granted");
  if (label) label.textContent = "Unlock Founder Portal";
  const dots = document.getElementById("passDotsLayer");
  if (dots) dots.innerHTML = "";
}

/* ============================================================
   LIVE ACTIVE ADMINS ONLINE PRESENCE (Firebase "active_admins")
   Unique per-tab session ID • 25s heartbeat • auto cleanup on exit
   ============================================================ */
let presenceUnsubscribe = null;
let presenceHeartbeat = null;
let presenceExitBound = false;

function getAdminSessionId() {
  const key = "arivex_admin_session_id";
  try {
    let sid = sessionStorage.getItem(key);
    if (!sid) {
      sid = `adm_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      sessionStorage.setItem(key, sid);
    }
    return sid;
  } catch {
    return `adm_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  }
}

function updateOnlineAdminsBadge(count) {
  const textEl = document.getElementById("onlineAdminsText");
  if (!textEl) return;
  const n = Math.max(1, Number(count) || 1);
  textEl.textContent = n === 1 ? "1 Admin Online" : `${n} Admins Online`;
}

function startAdminPresence() {
  const sid = getAdminSessionId();

  const attach = () => {
    if (!window.ArivexCloud || !window.ArivexCloud.pingAdminPresence) return;

    window.ArivexCloud.pingAdminPresence(sid).catch(() => {});

    if (presenceHeartbeat) clearInterval(presenceHeartbeat);
    presenceHeartbeat = setInterval(() => {
      if (isLoggedIn()) {
        window.ArivexCloud.pingAdminPresence(sid).catch(() => {});
      }
    }, 25000);

    if (!presenceUnsubscribe && window.ArivexCloud.subscribeAdminPresence) {
      presenceUnsubscribe = window.ArivexCloud.subscribeAdminPresence(
        (count) => updateOnlineAdminsBadge(count),
        () => updateOnlineAdminsBadge(1)
      );
    }

    if (!presenceExitBound) {
      presenceExitBound = true;
      const cleanup = () => {
        if (window.ArivexCloud && window.ArivexCloud.removeAdminPresence) {
          window.ArivexCloud.removeAdminPresence(sid);
        }
      };
      window.addEventListener("beforeunload", cleanup);
      window.addEventListener("pagehide", cleanup);
    }
  };

  if (window.ArivexCloud) attach();
  else window.addEventListener("arivex:firebase-ready", attach, { once: true });
}

function stopAdminPresence() {
  if (presenceHeartbeat) {
    clearInterval(presenceHeartbeat);
    presenceHeartbeat = null;
  }
  if (presenceUnsubscribe) {
    try { presenceUnsubscribe(); } catch { /* ignore */ }
    presenceUnsubscribe = null;
  }
  if (window.ArivexCloud && window.ArivexCloud.removeAdminPresence) {
    window.ArivexCloud.removeAdminPresence(getAdminSessionId());
  }
}

/* ============================================================
   IMAGE COMPRESSION & FILE UPLOAD
   ============================================================ */
function encodeCanvasCompressed(img, maxDim, quality) {
  const scale = Math.min(1, maxDim / img.width, maxDim / img.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0b0a08";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // Prefer compact WebP at 0.65 quality; fallback cleanly to JPEG 0.65
  const webp = canvas.toDataURL("image/webp", quality);
  if (webp.startsWith("data:image/webp")) return webp;
  return canvas.toDataURL("image/jpeg", quality);
}

function compressImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let dataUrl = encodeCanvasCompressed(img, 800, 0.65);
        // Gentle extra pass if photo is still large so 20 photos fit easily in localStorage
        if (dataUrl.length > 180000) {
          dataUrl = encodeCanvasCompressed(img, 680, 0.55);
        }
        resolve(dataUrl);
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function titleFromFilename(filename) {
  return String(filename || "Portfolio Project")
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim() || "Portfolio Project";
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ============================================================
   BIND EVENTS
   ============================================================ */
function initTabs() {
  document.querySelectorAll(".dash-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      document.querySelectorAll(".dash-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".tab-panel").forEach((p) => {
        const active = p.id === `panel-${target}`;
        p.classList.toggle("active", active);
        p.hidden = !active;
      });
    });
  });
}

function initForms() {
  // Interactive Physics Password Box & Animated White Circular Dots
  const passInputEl = document.getElementById("loginPasscode");
  const passBoxEl = document.getElementById("physicsPassBox");
  const dotsLayerEl = document.getElementById("passDotsLayer");
  const loginBtnEl = document.getElementById("loginSubmitBtn");
  const loginLabelEl = document.getElementById("loginSubmitLabel");
  const loginEyeBtn = document.querySelector('[data-toggle-pass="loginPasscode"]');

  const syncPassDots = () => {
    if (!dotsLayerEl || !passInputEl) return;
    if (passBoxEl?.classList.contains("is-error") || passBoxEl?.classList.contains("is-success")) return;
    const len = Math.min(20, (passInputEl.value || "").length);
    while (dotsLayerEl.children.length > len) dotsLayerEl.lastElementChild.remove();
    while (dotsLayerEl.children.length < len) {
      const dot = document.createElement("span");
      dot.className = "pass-dot";
      dotsLayerEl.appendChild(dot);
    }
  };

  passInputEl?.addEventListener("input", () => {
    if (passBoxEl?.classList.contains("is-error")) return;
    syncPassDots();
  });

  // Sync eye toggle visibility state so revealed characters show cleanly instead of dots
  loginEyeBtn?.addEventListener("click", () => {
    setTimeout(() => {
      if (passBoxEl && passInputEl) {
        passBoxEl.classList.toggle("is-revealed", passInputEl.type === "text");
      }
    }, 0);
  });

  // Login Gate with Physics Tilt-Spill (Wrong) & Emerald Checkmark Bounce (Correct)
  document.getElementById("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = document.getElementById("loginError");
    const entered = (passInputEl?.value || "").trim();

    if (passBoxEl?.classList.contains("is-success") || passBoxEl?.classList.contains("is-error")) return;

    if (entered === getPasscode()) {
      if (errEl) errEl.textContent = "";
      if (dotsLayerEl) {
        const layerW = dotsLayerEl.clientWidth || 220;
        const center = layerW * 0.5;
        Array.from(dotsLayerEl.children).forEach((dot) => {
          const offset = dot.offsetLeft + dot.offsetWidth * 0.5;
          dot.style.setProperty("--converge-x", `${(center - offset).toFixed(1)}px`);
        });
      }
      if (passBoxEl) passBoxEl.classList.add("is-success");
      if (loginBtnEl) loginBtnEl.classList.add("btn-granted");
      if (loginLabelEl) loginLabelEl.textContent = "Access Granted";

      setTimeout(() => {
        if (passInputEl) passInputEl.value = "";
        const overlay = document.getElementById("unlockOverlay");
        if (overlay) {
          overlay.hidden = false;
          overlay.setAttribute("aria-hidden", "false");
          setTimeout(() => {
            overlay.hidden = true;
            overlay.setAttribute("aria-hidden", "true");
            setSession(true);
            showDashboard();
          }, 760);
        } else {
          setSession(true);
          showDashboard();
        }
      }, 640);
    } else {
      if (errEl) errEl.textContent = "Incorrect Passcode";
      if (dotsLayerEl) {
        const dots = Array.from(dotsLayerEl.children);
        const total = dots.length;
        dots.forEach((dot, i) => {
          // Right-most dots spill out first under gravity as right side drops
          dot.style.setProperty("--spill-delay", `${(total - 1 - i) * 34}ms`);
        });
      }
      if (passBoxEl) {
        passBoxEl.classList.remove("is-error");
        void passBoxEl.offsetWidth;
        passBoxEl.classList.add("is-error");
      }
      setTimeout(() => {
        if (passBoxEl) passBoxEl.classList.remove("is-error");
        if (passInputEl) passInputEl.value = "";
        if (dotsLayerEl) dotsLayerEl.innerHTML = "";
        passInputEl?.focus();
      }, 960);
    }
  });

  // Logout (also removes live admin presence from Firestore immediately)
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    stopAdminPresence();
    setSession(false);
    showLogin();
    showToast("Logged out securely.");
  });

  // File Upload Preview (Supports 1 or multiple compressed photos up to 20 total)
  const fileInput = document.getElementById("projFile");
  const fileLabel = document.getElementById("fileDropLabel");
  const preview = document.getElementById("uploadPreview");
  const projMsg = document.getElementById("projectMsg");

  const resetUpload = () => {
    pendingUploads = [];
    if (fileInput) fileInput.value = "";
    if (fileLabel) fileLabel.textContent = "Choose 1 or more images (auto-compressed) or a video...";
    if (preview) {
      preview.hidden = true;
      preview.innerHTML = "";
    }
  };

  fileInput?.addEventListener("change", async () => {
    const files = Array.from(fileInput.files || []);
    if (!files.length) { resetUpload(); return; }
    if (projMsg) { projMsg.textContent = ""; projMsg.classList.remove("error", "success"); }

    const currentCount = loadProjects().length;
    const remaining = Math.max(0, MAX_PORTFOLIO_ITEMS - currentCount);

    if (remaining <= 0) {
      resetUpload();
      renderStats();
      if (projMsg) {
        projMsg.classList.add("error");
        projMsg.textContent = `Portfolio limit reached (${MAX_PORTFOLIO_ITEMS} / ${MAX_PORTFOLIO_ITEMS}). Delete a project first.`;
      }
      return;
    }

    const capped = files.slice(0, remaining);
    const wasTruncated = files.length > remaining;

    if (fileLabel) {
      fileLabel.textContent = capped.length === 1
        ? `Compressing ${capped[0].name}...`
        : `Compressing ${capped.length} photos...`;
    }

    const results = [];
    for (const file of capped) {
      if (file.type.startsWith("image/")) {
        const dataUrl = await compressImage(file);
        results.push({ type: "image", dataUrl, name: file.name });
      } else if (file.type.startsWith("video/")) {
        if (file.size > 700 * 1024) {
          if (projMsg) {
            projMsg.classList.add("error");
            projMsg.textContent = "Video exceeds Firestore 1MB doc limit (~700KB raw). Paste a YouTube/Drive link instead.";
          }
          continue;
        }
        const dataUrl = await readAsDataUrl(file);
        results.push({ type: "video", dataUrl, name: file.name });
      }
    }

    pendingUploads = results;
    if (!results.length) { resetUpload(); return; }

    const approxKb = Math.round(results.reduce((sum, r) => sum + (r.dataUrl.length * 0.75) / 1024, 0));
    if (fileLabel) {
      fileLabel.textContent = results.length === 1
        ? `${results[0].name} (~${approxKb} KB)`
        : `${results.length} files ready (~${approxKb} KB total)`;
    }

    preview.hidden = false;
    if (results.length === 1 && results[0].type === "video") {
      preview.innerHTML = `<video src="${results[0].dataUrl}" controls muted playsinline></video>`;
    } else if (results.length === 1) {
      preview.innerHTML = `<img src="${results[0].dataUrl}" alt="Preview" /><div class="upload-preview-meta">Compressed: ~${approxKb} KB</div>`;
    } else {
      const thumbs = results
        .slice(0, 12)
        .map((r) => `<img src="${r.dataUrl}" alt="${escapeHtml(r.name)}" />`)
        .join("");
      preview.innerHTML = `<div class="upload-preview-grid">${thumbs}</div><div class="upload-preview-meta">${results.length} photos compressed (~${approxKb} KB total)</div>`;
    }

    if (wasTruncated && projMsg) {
      projMsg.classList.add("error");
      projMsg.textContent = `Only ${remaining} slot${remaining === 1 ? "" : "s"} remaining (${currentCount} / ${MAX_PORTFOLIO_ITEMS}). Loaded the first ${remaining}.`;
    }
  });

  // Add Custom Category (saved in localStorage & synced with index.html)
  document.getElementById("addCategoryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newCategoryInput");
    const catMsg = document.getElementById("categoryMsg");
    const name = (input?.value || "").trim().replace(/\s+/g, " ");
    if (catMsg) catMsg.classList.remove("error", "success");

    if (!name || name.length < 2) {
      if (catMsg) { catMsg.classList.add("error"); catMsg.textContent = "Enter a valid category name (at least 2 characters)."; }
      return;
    }

    const existing = getAllCategories().some((c) => c.toLowerCase() === name.toLowerCase());
    if (existing) {
      if (catMsg) { catMsg.classList.add("error"); catMsg.textContent = `"${name}" already exists.`; }
      return;
    }

    const custom = loadCustomCategories();
    custom.push(name);
    saveCustomCategories(custom);
    activeFilter = name;
    if (input) input.value = "";
    renderCategoryPills();
    updateUploadVisibility();
    renderProjects();
    if (catMsg) {
      catMsg.classList.add("success");
      catMsg.textContent = `Category "${name}" added and synced to the live site!`;
      setTimeout(() => { catMsg.textContent = ""; }, 3200);
    }
    showToast(`Added category "${name}"`);
  });

  // Add Project (Saves directly to Cloud Firestore "projects" collection)
  document.getElementById("addProjectForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (activeFilter === "All") {
      if (projMsg) {
        projMsg.classList.remove("success");
        projMsg.classList.add("error");
        projMsg.textContent = "Select a specific category tab before uploading a project.";
      }
      return;
    }
    if (!window.ArivexCloud) {
      if (projMsg) {
        projMsg.classList.remove("success");
        projMsg.classList.add("error");
        projMsg.textContent = window.location.protocol === "file:"
          ? "Browsers block Firebase ES modules on file://. Open via https://arivex-studio.vercel.app/admin.html (or a local HTTP server)."
          : "Firebase module failed to load. Check internet/adblocker and refresh (Ctrl + F5).";
      }
      return;
    }
    const title = document.getElementById("projTitle").value.trim();
    const category = activeFilter;
    const description = document.getElementById("projDesc").value.trim();
    let liveUrl = document.getElementById("projUrl").value.trim();

    if (projMsg) projMsg.classList.remove("error", "success");
    const existingList = loadProjects();
    const remaining = MAX_PORTFOLIO_ITEMS - existingList.length;
    if (remaining <= 0) {
      renderStats();
      if (projMsg) {
        projMsg.classList.add("error");
        projMsg.textContent = `Portfolio limit reached (${MAX_PORTFOLIO_ITEMS} / ${MAX_PORTFOLIO_ITEMS}). Delete an existing project to upload more.`;
      }
      return;
    }

    const isBatch = pendingUploads.length > 1;
    if (!isBatch && (!title || !description)) {
      if (projMsg) {
        projMsg.classList.add("error");
        projMsg.textContent = "Please enter both Project Title and Description.";
      }
      return;
    }
    if (liveUrl && !/^https?:\/\//i.test(liveUrl)) liveUrl = `https://${liveUrl}`;

    const year = String(new Date().getFullYear());
    const itemsToSave = pendingUploads.length
      ? pendingUploads.slice(0, remaining).map((upload, idx) => ({
          title: isBatch
            ? (title ? `${title} (${idx + 1})` : titleFromFilename(upload.name))
            : title,
          category,
          client: "Arivex Studio",
          year,
          description: description || `Portfolio showcase in ${category}.`,
          link: liveUrl,
          image: upload.dataUrl,
          mediaType: upload.type,
          createdAt: Date.now()
        }))
      : [
          {
            title,
            category,
            client: "Arivex Studio",
            year,
            description,
            link: liveUrl,
            image: "",
            mediaType: "none",
            createdAt: Date.now()
          }
        ];

    const submitBtn = document.getElementById("addProjectSubmitBtn");
    const btnSpan = submitBtn?.querySelector("span");
    if (submitBtn) submitBtn.disabled = true;
    if (btnSpan) btnSpan.textContent = "Saving to Firebase...";

    const withTimeout = (promise, ms = 15000) =>
      Promise.race([
        promise,
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error("Request timed out (15s). Confirm Cloud Firestore is created and Rules allow write.")),
            ms
          )
        )
      ]);

    try {
      for (const item of itemsToSave) {
        await withTimeout(window.ArivexCloud.addProject(item));
      }

      e.target.reset();
      resetUpload();
      const publishedMsg = itemsToSave.length === 1
        ? "Uploaded to Cloud! ✓"
        : `Uploaded to Cloud! ✓ (${itemsToSave.length} photos)`;
      if (projMsg) {
        projMsg.classList.add("success");
        projMsg.textContent = publishedMsg;
      }
      showToast(publishedMsg);
      alert(publishedMsg);
    } catch (err) {
      const code = err && err.code ? `[${err.code}] ` : "";
      const detail = `${code}${(err && err.message) || "Failed to save project to Firestore."}`;
      console.error("[ArivexAdmin] Firestore save failed:", err);
      if (projMsg) {
        projMsg.classList.add("error");
        projMsg.textContent = `Firebase Error: ${detail}`;
      }
      showToast(`Firebase Error: ${detail}`, true);
      alert(`Firebase Error: ${detail}`);
    } finally {
      if (btnSpan) btnSpan.textContent = "Save & Publish to Cloud";
      renderStats();
    }
  });

  // Contact Details (Saves Phone 1, Phone 2 & Instagram directly to Firestore settings/contact)
  document.getElementById("contactForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("contactMsg");
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (msg) msg.classList.remove("error", "success");

    if (!window.ArivexCloud || !window.ArivexCloud.saveContact) {
      const errText = window.location.protocol === "file:"
        ? "Open via http/https (file:// blocks Firebase)."
        : "Firebase module failed to load. Refresh (Ctrl + F5).";
      if (msg) { msg.classList.add("error"); msg.textContent = errText; }
      alert(errText);
      return;
    }

    const phone1 = document.getElementById("editPhone1").value.trim() || "+91 00000 00000";
    const phone2 = document.getElementById("editPhone2").value.trim();
    const phone3 = (document.getElementById("adminPhone3")?.value || "").trim();
    const instagram = document.getElementById("editInstagram").value.trim() || "@your_instagram_id";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Saving to Cloud...";
    }

    try {
      await Promise.race([
        window.ArivexCloud.saveContact({ phone1, phone2, phone3, instagram, updatedAt: Date.now() }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Request timed out (15s). Check Firestore Rules for /settings/contact.")), 15000)
        )
      ]);
      console.info("[ArivexAdmin] Saved contact to Firestore:", { phone1, phone2, phone3, instagram });
      cloudContact = { phone1, phone2, phone3, instagram, updatedAt: Date.now() };
      renderStats();
      if (msg) {
        msg.classList.add("success");
        msg.textContent = "Saved to Firebase! ✓";
      }
      showToast("Saved to Firebase! ✓");
      alert("Saved to Firebase! ✓");
    } catch (err) {
      const code = err && err.code ? `[${err.code}] ` : "";
      const detail = `${code}${(err && err.message) || "Failed to save contact details."}`;
      console.error("[ArivexAdmin] Contact save failed:", err);
      if (msg) { msg.classList.add("error"); msg.textContent = `Firebase Error: ${detail}`; }
      showToast(`Firebase Error: ${detail}`, true);
      alert(`Firebase Error: ${detail}`);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Save Contact Details";
      }
    }
  });

  // Notification Email
  document.getElementById("notifyForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("notifyMsg");
    const email = document.getElementById("notifyEmail").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (msg) {
        msg.classList.remove("success");
        msg.classList.add("error");
        msg.textContent = "Enter a valid email address.";
      }
      return;
    }
    const current = loadContactInfo();
    saveContactInfo({ ...current, notifyEmail: email });
    if (msg) {
      msg.classList.remove("error");
      msg.classList.add("success");
      msg.textContent = "Notification email saved!";
    }
    showToast("Notification email saved!");
  });

  // Mark all inquiries read
  document.getElementById("markAllReadBtn")?.addEventListener("click", () => {
    const updated = loadInquiries().map((i) => ({ ...i, read: true }));
    saveInquiries(updated);
    renderInbox();
    renderStats();
    showToast("All inquiries marked read.");
  });

  // Change Passcode
  document.getElementById("passForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("passMsg");
    const cur = document.getElementById("currentPassInput").value.trim();
    const next = document.getElementById("newPassInput").value.trim();
    const confirm = document.getElementById("confirmPassInput").value.trim();

    if (msg) msg.classList.remove("error", "success");
    if (cur !== getPasscode()) {
      if (msg) { msg.classList.add("error"); msg.textContent = "Current passcode is incorrect."; }
      return;
    }
    if (next.length < 4) {
      if (msg) { msg.classList.add("error"); msg.textContent = "New passcode must be at least 4 characters."; }
      return;
    }
    if (next !== confirm) {
      if (msg) { msg.classList.add("error"); msg.textContent = "New passcodes do not match."; }
      return;
    }
    savePasscode(next);
    e.target.reset();
    if (msg) { msg.classList.add("success"); msg.textContent = "Admin passcode updated successfully!"; }
    showToast("Passcode updated!");
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initEyeToggles();
  initTabs();
  initForms();

  if (isLoggedIn()) showDashboard({ fromPopstate: true });
  else showLogin({ fromPopstate: true });

  // Android / mobile Back button returns cleanly from dashboard to login gate
  try {
    window.history.replaceState({ view: isLoggedIn() ? "admin-dashboard" : "admin-login" }, "", isLoggedIn() ? "#dashboard" : "#login");
  } catch { /* ignore */ }

  window.addEventListener("popstate", (e) => {
    if (e.state?.view === "admin-dashboard" && isLoggedIn()) {
      showDashboard({ fromPopstate: true });
    } else if (!document.getElementById("dashboard").hidden) {
      showLogin({ fromPopstate: true });
    }
  });

  window.addEventListener("storage", (e) => {
    if (!isLoggedIn()) return;
    if (e.key === INQUIRIES_STORAGE_KEY) { renderInbox(); renderStats(); }
    if (e.key === CATEGORIES_STORAGE_KEY) { renderCategoryPills(); updateUploadVisibility(); renderProjects(); }
    if (e.key === CONTACT_STORAGE_KEY) { populateContactForms(); renderStats(); }
  });

  // Register Service Worker for standalone PWA / PWABuilder support
  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
    const registerSw = () => {
      navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(() => {
        /* ignore registration errors in restricted contexts */
      });
    };
    if (document.readyState === "complete") registerSw();
    else window.addEventListener("load", registerSw, { once: true });
  }
});
