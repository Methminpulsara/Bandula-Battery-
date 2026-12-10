import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle, Phone, AlertTriangle, ArrowRight } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "නිවසටම පැමිණ කාර් බැටරි ගෙන්වා සවිකර දීම | Bandula Battery මොරටුව",
  description: `ඔබේ නිවසට හෝ වාහනය නවතා ඇති ස්ථානයටම පැමිණ කාර් බැටරි ගෙන්වා සවිකර දීමේ සේවාව. මොරටුව Bandula Battery අමතන්න: ${businessConfig.contact.phoneDisplay}.`,
  path: "/si/home-battery-delivery-installation",
  locale: "si",
  siPath: "/si/home-battery-delivery-installation",
  enPath: "/home-battery-delivery-installation",
});

const steps = [
  {
    step: "01",
    title: "Bandula Battery අමතන්න",
    desc: `${businessConfig.contact.phoneDisplay} අමතන්න හෝ WhatsApp පණිවිඩයක් යොමු කරන්න.`,
  },
  {
    step: "02",
    title: "වාහනයේ විස්තර එවන්න",
    desc: "වාහනයේ වර්ගය, මාදිලිය, නිෂ්පාදිත වර්ෂය, ඔබේ ස්ථානය සහ දැනට ඇති බැටරියේ ඡායාරූපයක් එවන්න.",
  },
  {
    step: "03",
    title: "බැටරිය සහ මිල තහවුරු කරන්න",
    desc: "ගැළපෙන බැටරි මාදිලිය, වත්මන් මිල සහ ප්‍රවාහන පහසුකම අප කණ්ඩායම විසින් තහවුරු කරයි.",
  },
  {
    step: "04",
    title: "ඔබේ ස්ථානයේදීම සවිකර දීම",
    desc: "තහවුරු කළ පසු නිවසටම හෝ වාහනය ඇති ස්ථානයට බැටරිය ගෙනැවිත් සවිකර දෙනු ලැබේ.",
  },
];

export default function SinhalaHomeBatteryDeliveryPage() {
  const waUrl = `${businessConfig.contact.whatsappHref}?text=${encodeURIComponent(
    "Hello Bandula Battery, I would like to arrange car battery delivery and installation at my location."
  )}`;

  return (
    <>
      <PageHero
        eyebrow="ජංගම බැටරි සේවාව"
        title="නිවසටම පැමිණ කාර් බැටරි ගෙන්වා සවිකර දීම"
        description="වෙළඳසැලට පැමිණීමට නොහැකි නම්, ඔබේ වාහනයේ විස්තර අප වෙත එවා නිවසේදීම හෝ සේවා ස්ථානයේදීම නව බැටරියක් සවිකර ගන්න."
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "නිවසටම බැටරි සේවාව", href: "/si/home-battery-delivery-installation" },
        ]}
        highlights={[
          { label: "දුරකථන", value: businessConfig.contact.phoneDisplay },
          { label: "වෙළඳසැල විවෘත", value: businessConfig.hours.shopCompact },
          { label: "හදිසි සේවාව", value: "24/7 Roadside Assistance" },
          { label: "ස්ථානය", value: businessConfig.address.compact },
        ]}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <h2 className="text-2xl font-black text-[#171B20] mb-6">
            සේවාව ක්‍රියාත්මක වන ආකාරය
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-6"
              >
                <span className="inline-block rounded bg-[#171B20] px-2.5 py-1 text-xs font-black text-[#D87943] mb-3">
                  පියවර {s.step}
                </span>
                <h3 className="text-base font-bold text-[#171B20]">{s.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <h3 className="text-lg font-black text-[#171B20]">
                ඔබ ලබාදිය යුතු විස්තර
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {[
                  "වාහනයේ වර්ගය (උදා: Toyota, Suzuki, Honda, Nissan)",
                  "වාහනයේ මාදිලිය සහ නිෂ්පාදිත වර්ෂය",
                  "දැනට ඇති බැටරියේ අංකය (උදා: 40B19L, 60B24L, LN2)",
                  "ඔබ සිටින ස්ථානය සහ බැටරියේ ඡායාරූපයක්",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#16834A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#171B20] p-6 text-white space-y-4">
              <div className="flex items-center gap-2 text-[#D87943] text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>24/7 හදිසි මාර්ගස්ථ බැටරි සහාය</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                වෙළඳසැල වසා ඇති වේලාවන්හිදී හෝ මගදී ඇතිවන හදිසි බැටරි දෝෂ සඳහා අපගේ වෙනම 24/7
                හදිසි මාර්ගස්ථ සහාය සේවාව ලබාගත හැකිය.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={businessConfig.contact.telHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#105452] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>අමතන්න {businessConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp පණිවිඩයක් යවන්න</span>
                </a>
              </div>
              <Link
                href="/si/blog/why-does-car-battery-drain"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D87943] hover:underline"
              >
                <span>කාර් බැටරිය බැසීමට හේතු සහ විසඳුම් කියවන්න</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
