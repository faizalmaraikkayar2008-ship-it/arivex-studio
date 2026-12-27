/**
 * Arivex Studio — Shared Firebase v10 Modular Cloud Database Helper
 * Connects both the public portfolio (index.html) and Founder Portal (admin.html)
 * directly to Cloud Firestore ("projects" collection) in real time.
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  setDoc,
  deleteDoc,
  doc,
  getDocs,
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

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const projectsCol = collection(db, "projects");
const contactDocRef = doc(db, "settings", "contact");
const activeAdminsCol = collection(db, "active_admins");
const PRESENCE_TTL_MS = 70000; // Consider admin online if heartbeat within 70s

function toTimestampMs(val) {
  if (!val) return 0;
  if (typeof val === "number") return val;
  if (typeof val.toMillis === "function") return val.toMillis();
  if (typeof val.seconds === "number") return val.seconds * 1000;
  return 0;
}

function mapDoc(docSnap) {
  const data = docSnap.data() || {};
  const link = data.link || data.liveUrl || "";
  const image = data.image || data.mediaData || "";
  const createdAtMs = toTimestampMs(data.createdAt);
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
    views: Number(data.views) || 0,
    createdAt: createdAtMs,
    isUserProject: true
  };
}

function sortByNewest(items) {
  return items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

function subscribeProjects(onUpdate, onError) {
  // Listen to full "projects" collection & sort client-side so docs are never dropped by orderBy
  return onSnapshot(
    projectsCol,
    (snapshot) => {
      const items = sortByNewest(snapshot.docs.map(mapDoc));
      if (typeof onUpdate === "function") onUpdate(items);
    },
    (err) => {
      console.error("[ArivexCloud] Firestore snapshot error:", err);
      if (typeof onError === "function") onError(err);
    }
  );
}

async function fetchProjects() {
  const snapshot = await getDocs(projectsCol);
  return sortByNewest(snapshot.docs.map(mapDoc));
}

async function addProject(projectData) {
  const payload = {
    title: projectData.title || "",
    category: projectData.category || "Web & App Development",
    description: projectData.description || "",
    link: projectData.link || projectData.liveUrl || "",
    image: projectData.image || projectData.mediaData || "",
    mediaType: projectData.mediaType || (projectData.image || projectData.mediaData ? "image" : "none"),
    client: projectData.client || "Arivex Studio",
    year: projectData.year || String(new Date().getFullYear()),
    views: 0,
    createdAt: Date.now()
  };
  const docRef = await addDoc(projectsCol, payload);
  return docRef.id;
}

async function deleteProject(docId) {
  if (!docId) return;
  await deleteDoc(doc(db, "projects", docId));
}

function subscribeContact(onUpdate, onError) {
  return onSnapshot(
    contactDocRef,
    (snap) => {
      const data = snap.exists() ? snap.data() || {} : null;
      if (typeof onUpdate === "function") onUpdate(data);
    },
    (err) => {
      console.error("[ArivexCloud] Contact snapshot error:", err);
      if (typeof onError === "function") onError(err);
    }
  );
}

async function saveContact(contactData) {
  const payload = {
    phone1: contactData.phone1 || "",
    phone2: contactData.phone2 || "",
    phone3: contactData.phone3 || "",
    instagram: contactData.instagram || "",
    updatedAt: Date.now()
  };
  await setDoc(contactDocRef, payload, { merge: true });
  console.info("[ArivexCloud] settings/contact saved:", payload);
  return payload;
}

/* Live Active Admins Online Presence (Firestore "active_admins") */
async function pingAdminPresence(sessionId) {
  if (!sessionId) return;
  const ref = doc(db, "active_admins", sessionId);
  await setDoc(ref, { lastSeen: Date.now() }, { merge: true });
}

async function removeAdminPresence(sessionId) {
  if (!sessionId) return;
  try {
    await deleteDoc(doc(db, "active_admins", sessionId));
  } catch { /* ignore cleanup error on tab close */ }
}

function subscribeAdminPresence(onCount, onError) {
  return onSnapshot(
    activeAdminsCol,
    (snapshot) => {
      const now = Date.now();
      let count = 0;
      snapshot.docs.forEach((docSnap) => {
        const d = docSnap.data() || {};
        const last = toTimestampMs(d.lastSeen);
        if (last && now - last <= PRESENCE_TTL_MS) {
          count += 1;
        }
      });
      if (typeof onCount === "function") onCount(count);
    },
    (err) => {
      console.warn("[ArivexCloud] Admin presence error:", err);
      if (typeof onError === "function") onError(err);
    }
  );
}

window.ArivexCloud = {
  app,
  db,
  projectId: firebaseConfig.projectId,
  subscribeProjects,
  fetchProjects,
  addProject,
  deleteProject,
  subscribeContact,
  saveContact,
  pingAdminPresence,
  removeAdminPresence,
  subscribeAdminPresence
};

console.info("[ArivexCloud] Firestore initialized for project:", firebaseConfig.projectId);
window.dispatchEvent(new CustomEvent("arivex:firebase-ready"));

// Lazy-load Analytics separately so adblockers can NEVER prevent Firestore from loading
import("https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js")
  .then(async ({ getAnalytics, isSupported }) => {
    if (await isSupported()) getAnalytics(app);
  })
  .catch(() => { /* silently skip analytics if blocked */ });
