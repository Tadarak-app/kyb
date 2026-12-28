import { doc, getDoc } from "firebase/firestore";
import type { User } from "firebase/auth";
import { firebaseDb } from "@/lib/firebase";

export const CHIEF_EMAIL = "czarzohaib@gmail.com";
export type EditorRole = "chief" | "editor";
export type AccessProfile = { uid: string; email: string; role: EditorRole; displayName?: string; bio?: string; photoURL?: string };

export async function getAccessProfile(user: User): Promise<AccessProfile | null> {
  const email = user.email?.toLowerCase();
  if (!email || !firebaseDb) return null;
  if (email === CHIEF_EMAIL) return { uid: user.uid, email, role: "chief", displayName: user.displayName ?? "Zohaib Qaiser" };
  const snapshot = await getDoc(doc(firebaseDb, "editors", email));
  if (!snapshot.exists()) return null;
  const data = snapshot.data();
  if (data.active !== true || !["chief", "editor"].includes(data.role)) return null;
  return { uid: user.uid, email, role: data.role, displayName: data.displayName ?? user.displayName ?? email, bio: data.bio, photoURL: data.photoURL };
}
