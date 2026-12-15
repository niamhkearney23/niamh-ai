import type { Metadata } from "next";
import { Archivo, Bodoni_Moda, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Analytics } from "@vercel/analytics/next";
import { ToastProvider } from "@/components/ui/toast";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

// The width axis is what makes the all-caps labels extra-wide (font-stretch: 125%).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font variables go on <html>: globals.css builds the font stacks from
    // them on :root, which can't see variables set on <body>.
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${archivo.variable} ${bodoni.variable}`}
    >
      <body className="antialiased">
        <ToastProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ToastProvider>
        <Analytics />
      </body>
    </html>
  );
}
