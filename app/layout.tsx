import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Ammama’s Stories | Magical stories for little imaginations", description: "Turn ideas into magical stories." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
