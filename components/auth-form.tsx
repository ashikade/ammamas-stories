"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [confirm, setConfirm] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const router = useRouter(); const signup = mode === "signup";
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setError("");
    if (signup && name.trim().length < 2) return setError("Please choose a name or nickname with at least 2 letters.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("That email address doesn’t look quite right.");
    if (password.length < 8) return setError("Your password needs at least 8 characters.");
    if (signup && password !== confirm) return setError("Those passwords don’t match yet.");
    setLoading(true); const supabase = createClient();
    const result = signup ? await supabase.auth.signUp({ email, password, options: { data: { display_name: name.trim() }, emailRedirectTo: `${window.location.origin}/auth/callback` } }) : await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (result.error) { setError(result.error.message.includes("already") ? "It looks like there’s already an account with that email. Try logging in!" : "Hmm, we couldn’t do that just now. Please check your details and try again."); return; }
    if (signup && !result.data.session) { setError("Check your email, then tap the confirmation link. We’ll take you straight to your dashboard. ✨"); return; }
    router.replace("/dashboard"); router.refresh();
  }
  return <form onSubmit={submit} className="space-y-4" noValidate>{signup && <label className="block text-sm font-extrabold">Name or nickname<input value={name} onChange={(event) => setName(event.target.value)} className="mt-1.5 w-full rounded-2xl border bg-cream px-4 py-3 outline-none" placeholder="What should we call you?" /></label>}<label className="block text-sm font-extrabold">Email<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" className="mt-1.5 w-full rounded-2xl border bg-cream px-4 py-3 outline-none" placeholder="you@example.com" /></label><label className="block text-sm font-extrabold">Password<input value={password} onChange={(event) => setPassword(event.target.value)} type="password" autoComplete={signup ? "new-password" : "current-password"} className="mt-1.5 w-full rounded-2xl border bg-cream px-4 py-3 outline-none" placeholder="At least 8 characters" /></label>{signup && <label className="block text-sm font-extrabold">Confirm password<input value={confirm} onChange={(event) => setConfirm(event.target.value)} type="password" autoComplete="new-password" className="mt-1.5 w-full rounded-2xl border bg-cream px-4 py-3 outline-none" placeholder="One more time" /></label>}{error && <p role="alert" className="rounded-xl bg-coral/15 px-3 py-2 text-sm font-bold text-[#9b3d39]">{error}</p>}<button disabled={loading} className="btn-primary w-full">{loading ? "Just a sprinkle of magic…" : signup ? "Create My Account ✨" : "Log In"}</button>{!signup && <Link href="/forgot-password" className="block text-center text-sm font-bold text-lilac underline">Forgot password?</Link>}<p className="pt-1 text-center text-sm font-bold text-ink/70">{signup ? "Already have an account? " : "Don’t have an account? "}<Link className="text-lilac underline" href={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Create one"}</Link></p></form>;
}
