import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Mono, Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

// Only the Instagram card preview uses these three, to match the images Junior publishes.
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", preload: false });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap", preload: false });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Junior by Lawgistics", template: "%s · Junior" },
  description: "Junior turns your judgments and notes into posts you approve before they go out.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFBF9" },
    { media: "(prefers-color-scheme: dark)", color: "#0C1310" },
  ],
};

// Applies the saved theme before first paint.
const themeScript = `(function(){try{var p=localStorage.getItem("junior-theme");if(p==="light"||p==="dark"){document.documentElement.setAttribute("data-theme",p)}}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${geist.variable} ${newsreader.variable} ${instrument.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
