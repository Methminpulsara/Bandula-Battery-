"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GoogleAnalytics } from "@next/third-parties/google";
import { X } from "lucide-react";
import { isSinhalaPath, localizeHref, type Locale } from "@/lib/i18n";

type ConsentState = "loading" | "unknown" | "accepted" | "declined";

const CONSENT_STORAGE_KEY = "td-automotive-cookie-consent-v1";
const OPEN_PREFERENCES_EVENT = "td:open-cookie-preferences";
const CONSENT_CHANGE_EVENT = "td:cookie-consent-change";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function isValidMeasurementId(id: string | undefined): id is string {
  if (!id) return false;
  const trimmed = id.trim();
  if (!trimmed || trimmed === "G-XXXXXXXXXX") return false;
  return /^G-[A-Z0-9]+$/i.test(trimmed);
}

function clearAnalyticsCookies() {
  if (typeof document === "undefined") return;

  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0]?.trim())
    .filter((name): name is string =>
      Boolean(
        name &&
          (name === "_ga" ||
            name.startsWith("_ga_") ||
            name === "_gid" ||
            name.startsWith("_gat"))
      )
    );

  const hostname = window.location.hostname;
  const domainParts = hostname.split(".");
  const candidateDomains = ["", hostname];

  if (domainParts.length >= 2) {
    candidateDomains.push(`.${domainParts.slice(-2).join(".")}`);
  }

  for (const name of cookieNames) {
    for (const domain of candidateDomains) {
      const domainAttr = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
    }
  }
}

function readConsentSnapshot(): ConsentState {
  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "accepted" || saved === "declined") {
      return saved;
    }
    return "unknown";
  } catch {
    return "unknown";
  }
}

function getServerConsentSnapshot(): ConsentState {
  return "loading";
}

function subscribeConsent(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
  };
}

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_PREFERENCES_EVENT));
  }
}

export function CookiePreferencesButton({
  className = "",
  lang = "en",
}: {
  className?: string;
  lang?: Locale;
}) {
  const pathname = usePathname() || "/";
  const isSi = isSinhalaPath(pathname) || lang === "si";
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className={
        className ||
        "text-slate-300 transition-colors hover:text-white hover:underline underline-offset-2"
      }
    >
      {isSi ? "කුකී මනාපයන්" : "Cookie Preferences"}
    </button>
  );
}

export default function CookieConsent({ lang = "en" }: { lang?: Locale }) {
  const pathname = usePathname() || "/";
  const activeLang: Locale = isSinhalaPath(pathname) ? "si" : lang;
  const isSi = activeLang === "si";
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const hasValidGaId = isValidMeasurementId(gaId);

  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsentSnapshot,
    getServerConsentSnapshot
  );
  const [isReopened, setIsReopened] = useState(false);

  // Keep the GA4 collection flag aligned with the saved consent choice.
  useEffect(() => {
    if (!hasValidGaId || consent === "loading") return;
    window[`ga-disable-${gaId}`] = consent !== "accepted";
  }, [consent, gaId, hasValidGaId]);

  useEffect(() => {
    function handleOpenPreferences() {
      setIsReopened(true);
    }

    window.addEventListener(OPEN_PREFERENCES_EVENT, handleOpenPreferences);
    return () => {
      window.removeEventListener(OPEN_PREFERENCES_EVENT, handleOpenPreferences);
    };
  }, []);

  function handleAccept() {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, "accepted");
    } catch {
      // The choice remains active for the current page even if storage is unavailable.
    }

    if (hasValidGaId) {
      window[`ga-disable-${gaId}`] = false;
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { analytics_storage: "granted" });
      }
    }

    window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT));
    setIsReopened(false);
  }

  function handleDecline() {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, "declined");
    } catch {
      // The choice remains active for the current page even if storage is unavailable.
    }

    if (hasValidGaId) {
      window[`ga-disable-${gaId}`] = true;
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { analytics_storage: "denied" });
      }
    }

    clearAnalyticsCookies();
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT));
    setIsReopened(false);
  }

  const showBanner = consent === "unknown" || isReopened;

  return (
    <>
      {consent === "accepted" && hasValidGaId && <GoogleAnalytics gaId={gaId} />}

      {showBanner && (
        <section
          aria-label={isSi ? "කුකී අවසරය" : "Cookie consent"}
          aria-live="polite"
          className="fixed inset-x-3 bottom-[4.5rem] z-40 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md"
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                {isSi ? (
                  <>
                    ඔබ පිළිගන්නේ නම් පමණක් අපි විකල්ප Google Analytics කුකීස් භාවිතා කරමු. අපගේ{" "}
                    <Link
                      href={localizeHref("/privacy-policy", activeLang)}
                      className="font-semibold text-[#171B20] underline underline-offset-2 hover:text-[#105452]"
                    >
                      පෞද්ගලිකත්ව ප්‍රතිපත්තිය
                    </Link>
                    {" "}හි විස්තර කර ඇති පරිදි Vercel Analytics සහ Speed Insights මගින් නිර්නාමික වෙබ් භාවිත සහ කාර්යසාධන මිනුම්ද රැස් කරයි.
                  </>
                ) : (
                  <>
                    We use optional Google Analytics cookies only if you accept. Vercel Analytics and
                    Speed Insights also collect anonymous website usage and performance measurements,
                    as explained in our{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-[#171B20] underline underline-offset-2 hover:text-[#105452]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </>
                )}
              </p>

              {isReopened && (
                <button
                  type="button"
                  onClick={() => setIsReopened(false)}
                  aria-label={isSi ? "කුකී මනාපයන් වසන්න" : "Close cookie preferences"}
                  className="shrink-0 rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDecline}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#171B20] transition-colors hover:bg-slate-50"
              >
                {isSi ? "ප්‍රතික්ෂේප කරන්න" : "Decline"}
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="rounded-md bg-[#171B20] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#105452]"
              >
                {isSi ? "පිළිගන්න" : "Accept"}
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
