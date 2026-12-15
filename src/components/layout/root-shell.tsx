import "@/app/globals.css";
import { Manrope, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_Sinhala } from "next/font/google";
import SiteHeader from "@/components/layout/header/site-header";
import SiteFooter from "@/components/layout/footer/site-footer";
import MobileCallCta from "@/components/layout/mobile-call-cta";
import CookieConsent from "@/components/shared/CookieConsent";
import { buildLocalBusinessSchema, buildWebSiteSchema } from "@/lib/schema";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  variable: "--font-noto-sinhala",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["500", "700"],
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('bandula-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootShell({
  lang,
  children,
}: {
  lang: "en" | "si";
  children: React.ReactNode;
}) {
  const localBusinessSchema = buildLocalBusinessSchema();
  const webSiteSchema = buildWebSiteSchema();

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${manrope.variable} ${plusJakarta.variable} ${notoSinhala.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`flex min-h-full flex-col bg-[#F5F2EB] dark:bg-[#111317] font-sans antialiased text-[#17191C] dark:text-[#F5F2EB] ${
          lang === "si" ? "leading-[1.8]" : ""
        }`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <SiteHeader lang={lang} />
        <main className="flex-1" id="main-content">
          {children}
        </main>
        <SiteFooter lang={lang} />
        <MobileCallCta lang={lang} />
        <CookieConsent lang={lang} />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
