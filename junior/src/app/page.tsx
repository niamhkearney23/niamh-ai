import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/dal";
import { supabaseConfigured } from "@/lib/env";
import { Landing } from "./_landing/landing";
import "./_landing/landing.css";

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Junior by Lawgistics" },
  description:
    "Junior turns your legal expertise into LinkedIn posts and client newsletters, written in your voice. Nothing goes out until you approve it.",
};

export default async function Home() {
  // Signed-in lawyers go straight to their work.
  if (supabaseConfigured() && (await getUser())) redirect("/draft");
  return <Landing fontClass={geist.variable} />;
}
