import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";
const CHIEF_EMAIL = "czarzohaib@gmail.com";
const hash = (value: string) => createHash("sha256").update(`${process.env.TDR_SESSION_SECRET ?? ""}:${value}`).digest("hex");
export async function POST(request: Request) {
  try {
    const code = String((await request.json()).code ?? "").trim(); const challengeId = (await cookies()).get("tdr_otp_challenge")?.value;
    if (!/^\d{6}$/.test(code) || !challengeId || !adminDb || !adminAuth) return NextResponse.json({ error: "Invalid or expired code." }, { status: 400 });
    const challengeRef = adminDb.doc(`loginChallenges/${challengeId}`); const snapshot = await challengeRef.get(); const challenge = snapshot.data();
    if (!challenge || challenge.attempts >= 5 || challenge.expiresAt.toDate() < new Date()) return NextResponse.json({ error: "Invalid or expired code." }, { status: 400 });
    if (challenge.codeHash !== hash(code)) { await challengeRef.update({ attempts: (challenge.attempts ?? 0) + 1 }); return NextResponse.json({ error: "Invalid or expired code." }, { status: 400 }); }
    const email = String(challenge.email).toLowerCase(); const editor = email === CHIEF_EMAIL ? { active: true, role: "chief" } : (await adminDb.doc(`editors/${email}`).get()).data();
    if (email !== CHIEF_EMAIL && editor?.active !== true) return NextResponse.json({ error: "This email is not an active TDR editor." }, { status: 403 });
    await challengeRef.delete(); const user = await adminAuth.getUserByEmail(email).catch(() => null); const uid = user?.uid ?? (await adminAuth.createUser({ email })).uid; const token = await adminAuth.createCustomToken(uid, { role: email === CHIEF_EMAIL ? "chief" : editor?.role ?? "editor" });
    const response = NextResponse.json({ customToken: token }); response.cookies.delete("tdr_otp_challenge"); response.cookies.set("tdr_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 60 * 60 * 24 * 30, path: "/" }); return response;
  } catch { return NextResponse.json({ error: "Unable to verify the sign-in code." }, { status: 500 }); }
}
