import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, AlertTriangle, ArrowRight } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "කාර් බැටරිය නිතර බහින්නේ ඇයි? හේතු, ලක්ෂණ සහ විසඳුම් | Bandula Battery",
  description:
    "කාර් බැටරිය ඉක්මනින් බැසීමට හේතු, ප්‍රධාන ලාම්පු දමා ගියහොත් බැටරිය බහිනවාද, parasitic drain යනු කුමක්ද සහ බැටරිය ආරක්ෂා කරගන්නා ආකාරය දැනගන්න.",
  path: "/si/blog/why-does-car-battery-drain",
  locale: "si",
  siPath: "/si/blog/why-does-car-battery-drain",
  enPath: "/blog/why-does-car-battery-drain",
  type: "article",
});

const causesSi = [
  {
    title: "1. පැරණි හෝ දුර්වල වූ බැටරිය",
    text: "කාලයත් සමඟ බැටරියේ අභ්‍යන්තර තහඩු ගෙවී යන බැවින් සම්පූර්ණ ආරෝපණයක් රඳවා ගැනීමට නොහැකි වේ.",
  },
  {
    title: "2. Alternator හෝ ආරෝපණ පද්ධතියේ දෝෂ",
    text: "Alternator එක හෝ drive belt එක දෝෂ සහිත නම් වාහනය ධාවනය වන විට බැටරිය නිසි ලෙස ආරෝපණය නොවේ.",
  },
  {
    title: "3. Parasitic Battery Drain",
    text: "එන්ජිම නිවා දමා වාහනය ලොක් කළ පසුවත් යම් විදුලි උපාංගයක් දිගටම විදුලිය ඇද ගැනීමයි.",
  },
  {
    title: "4. ඇතුළත ලාම්පු හෝ ඩිකි ලාම්පු දැල්වී තිබීම",
    text: "දොරක් නිසි ලෙස නොවැසීම හෝ කැබින්/ඩිකි ලාම්පුවක් දැල්වී තිබීම නිසා රාත්‍රිය පුරා බැටරිය බැස යා හැකිය.",
  },
  {
    title: "5. කෙටි ගමන් බිමන් බහුල වීම",
    text: "ඉතා කෙටි ගමන් වලදී එන්ජිම පණගැන්වීමට වැය වූ ශක්තිය නැවත ආරෝපණය වීමට ප්‍රමාණවත් කාලයක් නොලැබේ.",
  },
  {
    title: "6. Terminal මලකඩ කෑම හෝ බුරුල් වීම",
    text: "බැටරි කණු මත අපද්‍රව්‍ය හෝ සුදු පැහැති කුඩු බැඳී ඇති විට නිසි විදුලි සම්බන්ධතාවයට බාධා ඇති වේ.",
  },
];

export default function SinhalaCarBatteryDrainArticlePage() {
  const waUrl = `${businessConfig.contact.whatsappHref}?text=${encodeURIComponent(
    "Hello Bandula Battery, my car battery keeps draining. I would like to arrange a battery check or replacement."
  )}`;

  return (
    <>
      <PageHero
        eyebrow="බැටරි දැනුම"
        title="කාර් බැටරිය නිතර බහින්නේ ඇයි?"
        description="රියදුරන් මුහුණ දෙන ප්‍රධාන බැටරි බැසීමේ හේතු, හඳුනාගැනීමේ ලක්ෂණ සහ එය වළක්වා ගන්නා ආකාරය පිළිබඳ සම්පූර්ණ මාර්ගෝපදේශය."
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "කාර් බැටරි බැසීමට හේතු", href: "/si/blog/why-does-car-battery-drain" },
        ]}
        highlights={[
          { label: "වෙළඳසැලේ පරීක්ෂාව", value: "නොමිලේ" },
          { label: "විවෘත වේලාවන්", value: "පෙ.ව. 7:00 – රාත්‍රී 10:00" },
          { label: "හදිසි සේවාව", value: "24/7 Roadside" },
          { label: "දුරකථන", value: businessConfig.contact.phoneDisplay },
        ]}
      />

      <article className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <Container className="max-w-4xl space-y-10">
          <section className="space-y-3">
            <h2 className="text-2xl font-black text-[#171B20]">
              ප්‍රධාන ලාම්පු (Headlights) දමා ගියහොත් බැටරිය බහිනවාද?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              ඔව්. එන්ජිම නිවා දමා ඇති විට Alternator එක මගින් බැටරිය ආරෝපණය නොවන නිසා, ප්‍රධාන ලාම්පු
              හෝ ඇතුළත ලාම්පු පැය කිහිපයක් දැල්වී තිබුණහොත් රාත්‍රිය පුරා බැටරිය සම්පූර්ණයෙන්ම
              බැස යා හැකිය.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-[#171B20]">
              කාර් බැටරිය බැසීමට බහුලව බලපාන හේතු
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {causesSi.map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-5"
                >
                  <h3 className="text-base font-bold text-[#171B20]">{c.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-amber-200 bg-amber-50 p-6 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-amber-950 space-y-1">
              <p className="font-bold">අලුත් බැටරියක් දැමූ පසුත් නැවත බහිනවාද?</p>
              <p>
                බැටරිය අලුත් වුවත් Alternator එක හෝ Parasitic Drain දෝෂයක් තිබේ නම් නව බැටරියද
                ඉක්මනින් බැස යයි. එබැවින් නව බැටරියක් සවිකිරීමට පෙර Bandula Battery මොරටුව වෙතින්
                නොමිලේ ආරෝපණ පද්ධතිය පරීක්ෂා කරවා ගන්න.
              </p>
            </div>
          </section>

          <section className="rounded-2xl bg-[#171B20] p-6 sm:p-8 text-white space-y-4">
            <h2 className="text-xl sm:text-2xl font-black">
              බැටරි පරීක්ෂාවක් හෝ නව බැටරියක් අවශ්‍යද?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {businessConfig.address.full} ({businessConfig.address.landmark}) හි අපගේ වෙළඳසැලට
              පැමිණෙන්න, නැතහොත් නිවසටම බැටරි ගෙන්වා සවිකර ගැනීමට අප අමතන්න.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={businessConfig.contact.telHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0B3D3B] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>අමතන්න {businessConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp සහාය</span>
              </a>
              <Link
                href="/si/home-battery-delivery-installation"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                <span>නිවසටම බැටරි සේවාව</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}
