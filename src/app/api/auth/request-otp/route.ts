import { createHash, randomInt, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";
const CHIEF_EMAIL = "czarzohaib@gmail.com";
const hash = (value: string) => createHash("sha256").update(`${process.env.TDR_SESSION_SECRET ?? ""}:${value}`).digest("hex");
export async function POST(request: Request) {
  try {
    const email = String((await request.json()).email ?? "").trim().toLowerCase();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    if (!adminDb) return NextResponse.json({ error: "Passwordless login is not configured yet." }, { status: 503 });
    const editor = email === CHIEF_EMAIL ? { active: true } : (await adminDb.doc(`editors/${email}`).get()).data();
    if (email !== CHIEF_EMAIL && editor?.active !== true) return NextResponse.json({ error: "This email is not an active TDR editor." }, { status: 403 });
    const code = String(randomInt(100000, 1000000)); const challengeId = randomUUID();
    await adminDb.doc(`loginChallenges/${challengeId}`).set({ email, codeHash: hash(code), expiresAt: new Date(Date.now() + 10 * 60 * 1000), attempts: 0, createdAt: FieldValue.serverTimestamp() });
    const from = process.env.RESEND_FROM_EMAIL; const apiKey = process.env.RESEND_API_KEY;
    if (!from || !apiKey) return NextResponse.json({ error: "Resend is not configured yet." }, { status: 503 });
    const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [email], subject: "Your TDR admin sign-in code", html: `<p>Your TDR admin sign-in code is:</p><p style="font-size:28px;font-weight:bold;letter-spacing:8px">${code}</p><p>This code expires in 10 minutes and can be used only once.</p>` }) });
    if (!response.ok) return NextResponse.json({ error: "The sign-in email could not be sent." }, { status: 502 });
    const result = NextResponse.json({ ok: true }); result.cookies.set("tdr_otp_challenge", challengeId, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 600, path: "/" }); return result;
  } catch { return NextResponse.json({ error: "Unable to request a sign-in code." }, { status: 500 }); }
}
