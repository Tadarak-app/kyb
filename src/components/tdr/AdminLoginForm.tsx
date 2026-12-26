"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

export function AdminLoginForm() {
  const [status, setStatus] = useState("");
  return (
    <form className="admin-form" onSubmit={(event) => { event.preventDefault(); setStatus("Authentication is ready to connect. No public account was created."); }}>
      <label className="form-label" htmlFor="login-email">Email or username</label>
      <input className="text-input" id="login-email" name="email" autoComplete="username" required />
      <label className="form-label" htmlFor="login-password">Password</label>
      <input className="text-input" id="login-password" name="password" type="password" autoComplete="current-password" required />
      <button className="button button-primary form-submit" type="submit">Sign in <ArrowUpRight size={16} /></button>
      <p className="form-status" aria-live="polite">{status}</p>
    </form>
  );
}
