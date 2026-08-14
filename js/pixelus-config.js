
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

export const CONFIG_KEY = "pixelus_config";

export function loadConfig() {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch (e) {
        return null;
    }
}

export function saveConfig(config) {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

export function clearConfig() {
    localStorage.removeItem(CONFIG_KEY);
}

const config = loadConfig();

if (!config && !location.pathname.endsWith("setup.html")) {
    location.href = "setup.html";
    throw new Error("PixelUs: no config found, redirecting to setup.html");
}

let app = null, auth = null, db = null;

if (config) {
    app = getApps().length ? getApps()[0] : initializeApp(config.firebase);
    auth = getAuth(app);
    db = getFirestore(app);
}

export { app, auth, db, config };

export const driveScriptUrl = config?.driveScriptUrl || "";
export const driveFolderId = config?.driveFolderId || "";
export const driveFolderUrl = config?.driveFolderUrl || "";
export const startDate = config?.startDate || "";
export const coupleNames = config?.coupleNames || "";
