import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const display = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  display: "swap",
});

const sans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const title = "Zachary Duaibes — Backend, Infrastructure & ML Engineer";
const description =
  "Zachary Duaibes is a backend, infrastructure and ML engineer studying Computer Science (AI/ML) at Carleton University, with internships at Ross Video, Ribbon and the Government of Canada.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [profile.siteUrl+"/opengraph-image"],
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    images: [profile.siteUrl+"/opengraph-image"],
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#00182e" },
  ],
};

// Runs before first paint: applies the saved/system theme, flags motion support and
// opens the Dressing Room for ?view=room deep links (the page itself is static).
const bootScript = `(function(){try{var c=document.documentElement.classList;var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)c.add('dark');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('js-motion');if(new URLSearchParams(location.search).get('view')==='room')document.documentElement.dataset.view='room';}catch(e){}})();`;

const firstVisit = `history.scrollRestoration="manual";try{if(!location.hash&&!scrollY&&new URLSearchParams(location.search).get('view')!=='room'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('walkout-seen')){document.documentElement.dataset.walkoutFirst='';setTimeout(()=>delete document.documentElement.dataset.walkoutFirst,3500)}}catch{}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "Software Engineer",
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <head>
        <style>{`html[data-walkout-first] { background:#001d38; } html[data-walkout-first]:not(:has(.walkout-intro[open]))::after { content:""; position:fixed; inset:0; z-index:100; background:#001d38; pointer-events:none; }`}</style>
        <script dangerouslySetInnerHTML={{ __html: firstVisit }} />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-ink">{children}</body>
    </html>
  );
}
