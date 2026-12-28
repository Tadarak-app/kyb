import { createHash, randomInt, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
const CHIEF_EMAIL = "czarzohaib@gmail.com";
const hash = (value: string) => createHash("sha256").update(`${process.env.TDR_SESSION_SECRET ?? ""}:${value}`).digest("hex");
const diagnostic = (error: unknown) => (error instanceof Error ? error.message : String(error)).replace(/(private_key|client_email|apiKey|token|secret)[^,;]*/gi, "$1=[redacted]").slice(0, 240);

export async function POST(request: Request) {
  try {
    const email = String((await request.json()).email ?? "").trim().toLowerCase();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

    const { adminDb, firebaseAdminError } = await import("@/lib/firebase-admin");
    if (!adminDb) return NextResponse.json({ error: firebaseAdminError ?? "Firebase Admin initialization failed: Firestore is unavailable." }, { status: 503 });

    let editor;
    try {
      editor = email === CHIEF_EMAIL ? { active: true } : (await adminDb.doc(`editors/${email}`).get()).data();
    } catch (error) {
      return NextResponse.json({ error: `Firebase Admin Firestore access failed: ${diagnostic(error)}` }, { status: 503 });
    }
    if (email !== CHIEF_EMAIL && editor?.active !== true) return NextResponse.json({ error: "This email is not an active TDR editor." }, { status: 403 });

    const code = String(randomInt(100000, 1000000));
    const challengeId = randomUUID();
    try {
      await adminDb.doc(`loginChallenges/${challengeId}`).set({ email, codeHash: hash(code), expiresAt: new Date(Date.now() + 10 * 60 * 1000), attempts: 0, createdAt: new Date() });
    } catch (error) {
      return NextResponse.json({ error: `Firebase Admin challenge storage failed: ${diagnostic(error)}` }, { status: 503 });
    }

    const from = process.env.RESEND_FROM_EMAIL;
    const apiKey = process.env.RESEND_API_KEY;
    if (!from || !apiKey) return NextResponse.json({ error: "Resend dispatch failed: RESEND_API_KEY or RESEND_FROM_EMAIL is not set." }, { status: 503 });

    let response: Response;
    try {
      response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [email], subject: "Your TDR admin sign-in code", html: `<p>Your TDR admin sign-in code is:</p><p style="font-size:28px;font-weight:bold;letter-spacing:8px">${code}</p><p>This code expires in 10 minutes and can be used only once.</p>` }) });
    } catch (error) {
      return NextResponse.json({ error: `Resend dispatch request failed: ${diagnostic(error)}` }, { status: 502 });
    }
    if (!response.ok) {
      let providerMessage = "Resend rejected the email request.";
      try { const body = await response.json() as { message?: string; name?: string }; providerMessage = body.message ?? body.name ?? providerMessage; } catch { /* keep safe fallback */ }
      return NextResponse.json({ error: `Resend dispatch failed (HTTP ${response.status}): ${providerMessage.slice(0, 240)}` }, { status: 502 });
    }

    const result = NextResponse.json({ ok: true });
    result.cookies.set("tdr_otp_challenge", challengeId, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 600, path: "/" });
    return result;
  } catch (error) {
    return NextResponse.json({ error: `OTP request failed: ${diagnostic(error)}` }, { status: 500 });
  }
}
