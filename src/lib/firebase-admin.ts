import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

function serviceAccount(): Record<string, string> | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Record<string, string>;
    if (!parsed.project_id || !parsed.client_email || !parsed.private_key) return null;
    return { ...parsed, private_key: parsed.private_key.replace(/\\n/g, "\n") };
  } catch {
    return null;
  }
}

const account = serviceAccount();
let app: App | null = null;
try {
  app = account ? (getApps()[0] ?? initializeApp({ credential: cert(account) })) : null;
} catch {
  app = null;
}

let adminAuth: Auth | null = null;
let adminDb: Firestore | null = null;
try {
  if (app) {
    adminAuth = getAuth(app);
    adminDb = getFirestore(app);
  }
} catch {
  adminAuth = null;
  adminDb = null;
}

export const firebaseAdminConfigured = Boolean(app && adminAuth && adminDb);
export { adminAuth, adminDb };
