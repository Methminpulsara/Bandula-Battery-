import type { Metadata } from "next";
import type { ReactNode } from "react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { CookiePreferencesButton } from "@/components/shared/CookieConsent";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";

const LAST_UPDATED_SI = "2026 දෙසැම්බර් 2";

export const metadata: Metadata = buildPageMetadata({
  title: `පෞද්ගලිකත්ව ප්‍රතිපත්තිය – ${businessConfig.displayName}`,
  description: `${businessConfig.legalName} වෙබ් අඩවි විමසීම්, විශ්ලේෂණ, කුකීස් සහ පරිශීලක තොරතුරු හසුරුවන ආකාරය පැහැදිලි කරන පෞද්ගලිකත්ව ප්‍රතිපත්තිය.`,
  path: "/si/privacy-policy",
  locale: "si",
  siPath: "/si/privacy-policy",
  enPath: "/privacy-policy",
});

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-bold text-[#171B20]">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function ExternalPolicyLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[#171B20] underline decoration-slate-300 underline-offset-2 hover:text-[#105452]"
    >
      {children}
    </a>
  );
}

export default function SinhalaPrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="පෞද්ගලිකත්වය සහ කුකීස්"
        title="පෞද්ගලිකත්ව ප්‍රතිපත්තිය"
        description={`${businessConfig.legalName} වෙබ් අඩවි පිවිසුම්, පාරිභෝගික විමසීම් සහ විකල්ප විශ්ලේෂණ හසුරුවන ආකාරය.`}
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "පෞද්ගලිකත්ව ප්‍රතිපත්තිය", href: "/si/privacy-policy" },
        ]}
      />

      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <Container className="max-w-3xl">
          <div className="space-y-8 text-sm leading-relaxed text-slate-700">
            <div className="rounded-sm border border-[#E2DED5] bg-[#F5F2EB] p-5">
              <p className="font-bold text-[#17191C]">ප්‍රතිපත්ති තොරතුරු</p>
              <p className="mt-2">
                <strong>අවසන් යාවත්කාලීනය:</strong> {LAST_UPDATED_SI}
              </p>
              <p className="mt-1">
                <strong>ප්‍රධාන ආයතනය:</strong> {businessConfig.legalName} (නො. 05, පැරණි ගාලු පාර, මොරටුව 10400).
              </p>
              <p className="mt-1">
                <strong>ගල්කිස්ස ශාඛාව:</strong> {businessConfig.branches["mount-lavinia"].name} (නො. 227, ටෙම්ප්ලර්ස් පාර, ගල්කිස්ස).
              </p>
              <p className="mt-1">
                <strong>පෞද්ගලිකත්ව විමසීම් (දුරකථන):</strong>{" "}
                <a
                  href={businessConfig.privacyTelHref}
                  className="font-semibold text-[#17191C] underline underline-offset-2 hover:text-[#F05A28]"
                >
                  {businessConfig.privacyPhone}
                </a>
              </p>
            </div>

            <PolicySection title="1. අප කවුරුන්ද සහ මෙම ප්‍රතිපත්තිය ආවරණය කරන දේ">
              <p>
                මෙම වෙබ් අඩවිය {businessConfig.legalName} සහ එහි ගල්කිස්ස ශාඛාව වන {businessConfig.branches["mount-lavinia"].name} විසින් ක්‍රියාත්මක
                කරනු ලැබේ. ඔබ අපගේ වෙබ් අඩවියට පිවිසෙන විට, දුරකථනයෙන් හෝ WhatsApp මගින් සම්බන්ධ වන
                විට, විමසීම් පෝරමය භාවිතා කරන විට හෝ Google Maps භාවිතා කරන විට තොරතුරු හසුරුවන ආකාරය
                මෙහි පැහැදිලි කෙරේ.
              </p>
              <p>
                මෙම වෙබ් අඩවිය වාහන බැටරි, අමතර කොටස් සහ සේවාවන් පිළිබඳ තොරතුරු සපයයි. වෙබ් අඩවියේ
                විමසීම් පෝරමය හරහා කාඩ්පත් ගෙවීම් හෝ මාර්ගගත මිලදී ගැනීම් සිදු නොවේ.
              </p>
            </PolicySection>

            <PolicySection title="2. ඔබ අප වෙත ලබාදිය හැකි තොරතුරු">
              <ul className="list-disc space-y-1 pl-5">
                <li>ඔබේ නම සහ සම්බන්ධ කරගත හැකි දුරකථන අංකය.</li>
                <li>ඔබ විමසන භාණ්ඩය හෝ සේවා වර්ගය.</li>
                <li>ඔබ ලබාදීමට කැමති නම් වාහනයේ වර්ගය, මාදිලිය, වර්ෂය හෝ බැටරි විස්තර.</li>
                <li>ඔබගේ ප්‍රශ්නය හෝ මිල විමසීමේ විස්තර.</li>
                <li>ඔබ ඊමේල් මගින් සම්බන්ධ වුවහොත් ඔබේ ඊමේල් ලිපිනය සහ පණිවිඩයේ අන්තර්ගතය.</li>
              </ul>
              <p>
                කරුණාකර මුරපද, OTP අංක හෝ බැංකු කාඩ්පත් විස්තර වෙබ් පෝරමය හෝ WhatsApp හරහා එවීමෙන් වළකින්න.
              </p>
            </PolicySection>

            <PolicySection title="3. වෙබ් අඩවියේ විමසීම් පෝරමය ක්‍රියාත්මක වන ආකාරය">
              <p>
                විමසීම් පෝරමය මගින් WhatsApp පණිවිඩයක් සකස් කර ඔබට පරීක්ෂා කිරීම සඳහා WhatsApp විවෘත
                කරයි. එම පණිවිඩය යැවීම හෝ නොයැවීම ඔබේ තීරණයකි; පෝරමය මගින් ඔබේ දත්ත Bandula Battery
                දත්ත ගබඩාවකට සෘජුවම උඩුගත නොකරයි.
              </p>
              <p>
                ඔබ WhatsApp භාවිතා කිරීමට අකමැති නම් දුරකථන ඇමතුමක් හෝ ඊමේල් මගින් අප සම්බන්ධ කරගත හැකිය.
              </p>
            </PolicySection>

            <PolicySection title="4. විමසීම් තොරතුරු භාවිතා කරන හේතු">
              <ul className="list-disc space-y-1 pl-5">
                <li>ඔබගේ ප්‍රශ්නවලට පිළිතුරු දීම සහ භාණ්ඩ/සේවා තොරතුරු ලබාදීම.</li>
                <li>ඔබගේ වාහනයට ගැළපෙන බැටරිය සහ තොග තත්ත්වය පරීක්ෂා කිරීම.</li>
                <li>මිල ගණන්, ප්‍රවාහනය හෝ සවිකිරීමේ ඉල්ලීම් සම්බන්ධයෙන් කටයුතු කිරීම.</li>
                <li>පාරිභෝගික සහාය සහ වගකීම් (warranty) සම්බන්ධ විමසීම් සඳහා සහාය වීම.</li>
              </ul>
            </PolicySection>

            <PolicySection title="5. වෙබ් අඩවි විශ්ලේෂණ සහ කාර්යසාධන මිනුම්">
              <p>
                වෙබ් අඩවියේ සාමාන්‍ය භාවිතය සහ තාක්ෂණික කාර්යසාධනය මැනීම සඳහා Vercel Web Analytics
                සහ Vercel Speed Insights භාවිතා කෙරේ. Vercel ආයතනයට අනුව මෙම සේවාවන් තෙවන පාර්ශවීය
                කුකීස් භාවිතා නොකර නිර්නාමික මිනුම් පමණක් රැස් කරයි.
              </p>
              <p>
                වලංගු GA4 ID එකක් වින්‍යාස කර ඇති විට පමණක්, ඔබ කුකී බැනරයේ{" "}
                <strong>පිළිගන්න (Accept)</strong> තෝරාගත් පසු Google Analytics 4 (GA4) ක්‍රියාත්මක වේ.
                ඔබ <strong>ප්‍රතික්ෂේප කරන්න (Decline)</strong> තෝරාගන්නේ නම් GA4 පූරණය නොවේ.
              </p>
            </PolicySection>

            <PolicySection title="6. කුකීස් සහ බ්‍රව්සර් ගබඩා කිරීම">
              <p>
                ඔබගේ කුකී තේරීම{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                  bandula-battery-cookie-consent-v1
                </code>{" "}
                යටතේ ඔබේ බ්‍රව්සරයේ local storage හි සුරැකේ. ඔබට ඕනෑම වේලාවක පාදමේ ඇති{" "}
                <CookiePreferencesButton
                  lang="si"
                  className="inline font-bold text-[#105452] underline underline-offset-2"
                />{" "}
                හරහා ඔබේ මනාපයන් වෙනස් කළ හැකිය.
              </p>
            </PolicySection>

            <PolicySection title="7. තෙවන පාර්ශවීය සේවාවන්">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>WhatsApp:</strong>{" "}
                  <ExternalPolicyLink href="https://www.whatsapp.com/legal/privacy-policy">
                    WhatsApp Privacy Policy
                  </ExternalPolicyLink>
                </li>
                <li>
                  <strong>Google Maps &amp; Google Analytics 4:</strong>{" "}
                  <ExternalPolicyLink href="https://policies.google.com/privacy">
                    Google Privacy Policy
                  </ExternalPolicyLink>
                </li>
                <li>
                  <strong>Vercel:</strong>{" "}
                  <ExternalPolicyLink href="https://vercel.com/legal/privacy-policy">
                    Vercel Privacy Policy
                  </ExternalPolicyLink>
                </li>
              </ul>
            </PolicySection>

            <PolicySection title="8. ඔබගේ අයිතිවාසිකම් සහ සම්බන්ධ වීම">
              <p>
                ඔබ ලබාදුන් තොරතුරු සම්බන්ධයෙන් විමසීමට, නිවැරදි කිරීමට හෝ මකා දැමීමට අවශ්‍ය නම්{" "}
                <a
                  href={businessConfig.privacyTelHref}
                  className="font-semibold text-[#17191C] underline underline-offset-2"
                >
                  {businessConfig.privacyPhone}
                </a>{" "}
                අංකයට අමතන්න.
              </p>
            </PolicySection>
          </div>
        </Container>
      </section>
    </>
  );
}
