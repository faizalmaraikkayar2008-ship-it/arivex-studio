/**
 * Arivex Studio — Standalone Founder Admin Portal Controller
 * Syncs Portfolio Projects, Contact Details, Notification Email & Inquiries
 * with the public site (index.html) via shared localStorage keys.
 */

const ADMIN_SESSION_KEY = "arivex_admin_active";
const ADMIN_PASS_STORAGE_KEY = "arivex_admin_passcode";
const PROJECTS_STORAGE_KEY = "arivex_user_projects";
const CATEGORIES_STORAGE_KEY = "arivex_custom_categories";
const CONTACT_STORAGE_KEY = "arivex_contact_info";
const INQUIRIES_STORAGE_KEY = "arivex_inquiries";

const EYE_OPEN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

let activeFilter = "All";
let pendingUpload = null;
let toastTimer = null;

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
  loadCustomCategories().forEach((cat) => {
    const clean = cat.trim();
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
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveProjects(list) {
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function loadContactInfo() {
  const defaults = {
    phone: AGENCY_CONFIG.phoneDisplay || AGENCY_CONFIG.phoneNumber || "+91 00000 00000",
    instagram: AGENCY_CONFIG.instagramHandle || "@your_instagram_id",
    notifyEmail: AGENCY_CONFIG.notifyEmail || "arivexstudio@gmail.com"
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
  setText("statProjects", String(projects.length));
  setText("statUnread", String(unread));
  setText("statPhone", info.phone);
  setText("statInstagram", info.instagram);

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
      const thumbHtml = item.mediaData
        ? item.mediaType === "video"
          ? `<video src="${item.mediaData}" muted playsinline preload="metadata"></video>`
          : `<img src="${item.mediaData}" alt="${escapeHtml(item.title)}" />`
        : `<span>${escapeHtml(item.category)}</span>`;

      return `
      <article class="proj-item">
        <div class="proj-thumb">${thumbHtml}</div>
        <div class="proj-body">
          <span class="proj-cat">${escapeHtml(item.category)}</span>
          <h3 class="proj-title">${escapeHtml(item.title)}</h3>
          <p class="proj-desc">${escapeHtml(item.description)}</p>
          <div class="proj-actions">
            ${
              item.liveUrl
                ? `<a href="${escapeHtml(item.liveUrl)}" class="btn btn-outline btn-xs" target="_blank" rel="noopener noreferrer">Open Link</a>`
                : ""
            }
            <button type="button" class="btn btn-danger btn-xs" data-del-proj="${escapeHtml(item.id)}">Delete</button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  listEl.querySelectorAll("[data-del-proj]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-proj");
      const updated = loadProjects().filter((p) => p.id !== id);
      saveProjects(updated);
      renderProjects();
      renderStats();
      showToast("Project deleted.");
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
  const phoneEl = document.getElementById("editPhone");
  const igEl = document.getElementById("editInstagram");
  const emailEl = document.getElementById("notifyEmail");
  if (phoneEl) phoneEl.value = info.phone;
  if (igEl) igEl.value = info.instagram;
  if (emailEl) emailEl.value = info.notifyEmail;
}

function showDashboard() {
  document.getElementById("authGate").hidden = true;
  document.getElementById("dashboard").hidden = false;
  renderFounders();
  populateContactForms();
  renderCategoryPills();
  updateUploadVisibility();
  renderProjects();
  renderInbox();
  renderStats();
}

function showLogin() {
  document.getElementById("dashboard").hidden = true;
  document.getElementById("authGate").hidden = false;
  const err = document.getElementById("loginError");
  if (err) err.textContent = "";
}

/* ============================================================
   IMAGE COMPRESSION & FILE UPLOAD
   ============================================================ */
function compressImage(file) {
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
  // Login Gate with 1-second smooth transition overlay
  document.getElementById("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const passInput = document.getElementById("loginPasscode");
    const errEl = document.getElementById("loginError");
    const entered = (passInput?.value || "").trim();

    if (entered === getPasscode()) {
      if (errEl) errEl.textContent = "";
      if (passInput) passInput.value = "";
      const overlay = document.getElementById("unlockOverlay");
      if (overlay) {
        overlay.hidden = false;
        overlay.setAttribute("aria-hidden", "false");
        setTimeout(() => {
          overlay.hidden = true;
          overlay.setAttribute("aria-hidden", "true");
          setSession(true);
          showDashboard();
        }, 1000);
      } else {
        setSession(true);
        showDashboard();
      }
    } else {
      if (errEl) errEl.textContent = "Incorrect passcode. Please try again.";
      if (passInput) passInput.value = "";
    }
  });

  // Logout
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    setSession(false);
    showLogin();
    showToast("Logged out securely.");
  });

  // File Upload Preview
  const fileInput = document.getElementById("projFile");
  const fileLabel = document.getElementById("fileDropLabel");
  const preview = document.getElementById("uploadPreview");
  const projMsg = document.getElementById("projectMsg");

  const resetUpload = () => {
    pendingUpload = null;
    if (fileInput) fileInput.value = "";
    if (fileLabel) fileLabel.textContent = "Choose an image or video file...";
    if (preview) {
      preview.hidden = true;
      preview.innerHTML = "";
    }
  };

  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) { resetUpload(); return; }
    if (fileLabel) fileLabel.textContent = file.name;
    if (projMsg) { projMsg.textContent = ""; projMsg.classList.remove("error", "success"); }

    if (file.type.startsWith("image/")) {
      const dataUrl = await compressImage(file);
      pendingUpload = { type: "image", dataUrl };
      preview.hidden = false;
      preview.innerHTML = `<img src="${dataUrl}" alt="Preview" />`;
    } else if (file.type.startsWith("video/")) {
      if (file.size > 2 * 1024 * 1024) {
        pendingUpload = null;
        if (projMsg) {
          projMsg.classList.add("error");
          projMsg.textContent = "Video exceeds 2MB browser storage limit. Paste a video link instead.";
        }
        return;
      }
      const dataUrl = await readAsDataUrl(file);
      pendingUpload = { type: "video", dataUrl };
      preview.hidden = false;
      preview.innerHTML = `<video src="${dataUrl}" controls muted playsinline></video>`;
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

  // Add Project (Strictly assigned to the active specific category tab)
  document.getElementById("addProjectForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (activeFilter === "All") {
      if (projMsg) {
        projMsg.classList.remove("success");
        projMsg.classList.add("error");
        projMsg.textContent = "Select a specific category tab before uploading a project.";
      }
      return;
    }
    const title = document.getElementById("projTitle").value.trim();
    const category = activeFilter;
    const description = document.getElementById("projDesc").value.trim();
    let liveUrl = document.getElementById("projUrl").value.trim();

    if (projMsg) projMsg.classList.remove("error", "success");
    if (!title || !description) {
      if (projMsg) {
        projMsg.classList.add("error");
        projMsg.textContent = "Please enter both Project Title and Description.";
      }
      return;
    }
    if (liveUrl && !/^https?:\/\//i.test(liveUrl)) liveUrl = `https://${liveUrl}`;

    const project = {
      id: `proj-${Date.now()}`,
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
      mediaData: pendingUpload ? pendingUpload.dataUrl : ""
    };

    const list = loadProjects();
    list.unshift(project);
    if (!saveProjects(list)) {
      if (projMsg) {
        projMsg.classList.add("error");
        projMsg.textContent = "Storage limit reached. Try a smaller image or link URL.";
      }
      return;
    }

    e.target.reset();
    resetUpload();
    renderProjects();
    renderStats();
    if (projMsg) {
      projMsg.classList.add("success");
      projMsg.textContent = "Project published to live site!";
    }
    showToast("Project published!");
  });

  // Contact Details
  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("contactMsg");
    const current = loadContactInfo();
    const phone = document.getElementById("editPhone").value.trim() || "+91 00000 00000";
    const instagram = document.getElementById("editInstagram").value.trim() || "@your_instagram_id";
    saveContactInfo({ ...current, phone, instagram });
    renderStats();
    if (msg) {
      msg.classList.remove("error");
      msg.classList.add("success");
      msg.textContent = "Contact details saved and synced!";
    }
    showToast("Contact details saved!");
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

  if (isLoggedIn()) showDashboard();
  else showLogin();

  window.addEventListener("storage", (e) => {
    if (!isLoggedIn()) return;
    if (e.key === INQUIRIES_STORAGE_KEY) { renderInbox(); renderStats(); }
    if (e.key === PROJECTS_STORAGE_KEY) { renderProjects(); renderStats(); }
    if (e.key === CATEGORIES_STORAGE_KEY) { renderCategoryPills(); updateUploadVisibility(); renderProjects(); }
    if (e.key === CONTACT_STORAGE_KEY) { populateContactForms(); renderStats(); }
  });
});
