import Link from "next/link";
import { Logo } from "./logo";
export function SiteNav() { return <header className="shell flex items-center justify-between py-5"><Logo /><nav className="hidden items-center gap-7 text-sm font-extrabold sm:flex"><a href="#how-it-works">How it works</a><Link href="/login">Log in</Link><Link className="btn-primary !px-4 !py-2" href="/signup">Create a story ✨</Link></nav><Link className="btn-primary !px-3 !py-2 text-sm sm:hidden" href="/signup">Start ✨</Link></header>; }
