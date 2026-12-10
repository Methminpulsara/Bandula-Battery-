import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, AlertTriangle } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "වාහන බැටරි ගැළපුම් මාර්ගෝපදේශය – කාර්, හයිබ්‍රිඩ්, ත්‍රීවීල් සහ වාණිජ වාහන | Bandula Battery",
  description:
    "ශ්‍රී ලංකාවේ මෝටර් රථ, හයිබ්‍රිඩ් වාහන (Prius, Aqua, WagonR, Alto), Bajaj ත්‍රීරථ, E-Bikes සහ වාණිජ ලොරි සඳහා නිවැරදි බැටරි ප්‍රමාණ සහ JIS/DIN ප්‍රමිතීන් පිළිබඳ මාර්ගෝපදේශය.",
  path: "/si/vehicle-types",
  locale: "si",
  siPath: "/si/vehicle-types",
  enPath: "/vehicle-types",
});

const vehicleGuidesSi = [
  {
    id: "cars-and-suvs",
    badge: "මගී වාහන",
    title: "මෝටර් රථ, Kei රථ සහ SUV වාහන",
    headline: "ශ්‍රී ලංකාවේ ජනප්‍රිය පවුලේ සහ වාණිජ මෝටර් රථ සඳහා නිවැරදි බැටරි ගැළපීම",
    summary:
      "කුඩා ජපන් මෝටර් රථ (Alto, WagonR) සිට හයිබ්‍රිඩ් මෝටර් රථ (Prius, Axio, Grace) සහ යුරෝපීය Start-Stop වාහන දක්වා, නිවැරදි Ah ධාරිතාව සහ DIN/JIS ප්‍රමිතිය තෝරා ගැනීම ඉතා වැදගත් වේ.",
    context:
      "මොරටුව සහ කොළඹ අවට නාගරික රථවාහන තදබදය සහ අධික වායුසමීකරණ භාවිතය නිසා බැටරිය මත විශාල පීඩනයක් ඇති වේ. වැරදි JIS/DIN ප්‍රමාණයේ බැටරියක් සවිකිරීමෙන් බැටරිය ඉක්මනින් දුර්වල විය හැකිය.",
    specs: [
      "Kei සහ කුඩා මෝටර් රථ සඳහා Sealed Maintenance-Free (SMF) 35Ah – 45Ah",
      "1.3L – 1.8L පෙට්‍රල් රථ සඳහා Silver-Alloy 45Ah – 65Ah",
      "හයිබ්‍රිඩ් සහ Start-Stop වාහන සඳහා AGM / EFB 60Ah – 80Ah",
    ],
    models: [
      "Toyota: Prius, Aqua, Axio, Premio, Allion, Vitz, Yaris, Corolla",
      "Suzuki: Alto, WagonR, Spacia, Hustler, Swift, Celerio, Every",
      "Honda: Fit, Grace, Vezel, Civic, Insight, CR-V",
      "Nissan: Leaf (12V aux), X-Trail, Sunny, Note e-Power",
      "යුරෝපීය: BMW 3/5 Series, Mercedes-Benz C/E-Class (AGM අවශ්‍ය වේ)",
    ],
    tips: [
      "ඔබේ වාහනයට JIS හෝ DIN ප්‍රමිතියෙන් කුමක් අවශ්‍ය දැයි සැමවිටම පරීක්ෂා කරන්න.",
      "බැටරි කේබල් ඇදීමකින් තොරව සවිකිරීමට Terminal දිශාව (L හෝ R) තහවුරු කරන්න.",
      "හයිබ්‍රිඩ් වාහන සඳහා බාහිර වායු නල සම්බන්ධතාවයක් සහිත 12V auxiliary බැටරියක් අවශ්‍ය වේ.",
    ],
  },
  {
    id: "three-wheelers",
    badge: "වාණිජ ප්‍රවාහන",
    title: "ත්‍රීරථ (Tuk-Tuks)",
    headline: "දෛනික ධාවනය සඳහා කම්පන-ප්‍රතිරෝධී ශක්තිමත් බලය",
    summary:
      "ශ්‍රී ලංකාවේ ත්‍රීරථ දිනපතා කෙටි ගමන්, නැවත පණගැන්වීම් සහ රළු මාර්ගවල ධාවනය වේ. ඒ සඳහා විශේෂයෙන් නිපදවූ ත්‍රීවීල් බැටරි භාවිතා කළ යුතුය.",
    context:
      "Bandula Battery වෙතින් කම්පනයට ඔරොත්තු දෙන ඝන තහඩු සහිත Exide 3WB-MF සහ Dagenite Trishaw බැටරි ලබාගත හැකිය.",
    specs: [
      "26Ah – 35Ah Heavy-Duty Cast Grid Starter බැටරි",
      "Exide 3WB-MF සහ Dagenite Trishaw 3WB-MF",
    ],
    models: [
      "Bajaj RE 2-Stroke & 4-Stroke (පෙට්‍රල්, LPG, ඩීසල්)",
      "Bajaj Maxima Commercial Cargo",
      "TVS King Deluxe & Duramax",
      "Piaggio Ape City & Diesel 3-Wheelers",
    ],
    tips: [
      "මාර්ග කම්පන අවම කිරීමට රබර් පාදමක් සහ බැටරි රඳවනය නිවැරදිව සවි කරන්න.",
      "Terminal කේබල් තදින් සවි වී ඇති බව තහවුරු කරන්න.",
    ],
  },
  {
    id: "ebikes-and-light-evs",
    badge: "පරිසර හිතකාමී ප්‍රවාහන",
    title: "E-Bikes සහ විදුලි ස්කූටර්",
    headline: "දෛනික ගමන් බිමන් සඳහා Deep-Cycle බැටරි",
    summary:
      "මෝටර් රථ බැටරි මෙන් නොව, විදුලි ස්කූටර් සහ E-Bikes සඳහා නැවත නැවත ආරෝපණය සහ විසර්ජනය කළ හැකි Deep-Cycle VRLA සහ AGM බැටරි අවශ්‍ය වේ.",
    context:
      "36V, 48V සහ 60V විදුලි ස්කූටර් සඳහා ගැළපෙන Deep-Cycle බැටරි කට්ටල පිළිබඳව Bandula Battery වෙතින් උපදෙස් ලබාගත හැකිය.",
    specs: [
      "12V 12Ah – 20Ah Deep-Cycle VRLA Gel බැටරි",
      "High-Density Cyclic AGM බැටරි කට්ටල",
    ],
    models: [
      "Volta විදුලි ස්කූටර්",
      "Atomic විදුලි ස්කූටර්",
      "Ravi E-Bikes සහ 48V/60V ආනයනික ස්කූටර්",
    ],
    tips: [
      "එකම බැටරි කට්ටලය තුළ පැරණි සහ අලුත් බැටරි මිශ්‍ර නොකරන්න.",
      "බැටරියේ මිලිමීටර (L x W x H) ප්‍රමාණය නිවැරදිව මැන තහවුරු කරන්න.",
    ],
  },
  {
    id: "commercial-trucks-and-buses",
    badge: "වාණිජ සහ ප්‍රවාහන",
    title: "සැහැල්ලු ට්‍රක් රථ, වෑන් සහ වාණිජ වාහන",
    headline: "ඩීසල් එන්ජින් සඳහා ඉහළ Cold-Cranking බලය",
    summary:
      "Tata Ace, Dimo Batta, Toyota HiAce KDH සහ Isuzu Elf වැනි වාණිජ වාහන සඳහා ඉහළ ආරම්භක ධාරාවක් සහිත බැටරි අවශ්‍ය වේ.",
    context:
      "දිගු ධාවන කාලසටහන් සහ අධික උෂ්ණත්වයට ඔරොත්තු දෙන Exide, Yuasa සහ Amaron වාණිජ බැටරි පිළිබඳව අපෙන් විමසන්න.",
    specs: [
      "HiAce, Caravan සහ වෑන් රථ සඳහා 65Ah – 75Ah",
      "Isuzu Elf, Canter සහ සැහැල්ලු ලොරි සඳහා 90Ah – 100Ah",
      "Ashok Leyland, Tata සහ බස් රථ සඳහා 120Ah – 150Ah+",
    ],
    models: [
      "Toyota: HiAce (LH113, KDH200/201), Dyna, TownAce",
      "Nissan: Caravan (E25, NV350), Vanette",
      "Isuzu: Elf NKR, NPR, Forward",
      "Mitsubishi: Canter, Rosa",
      "Tata / Ashok Leyland: Ace, Dimo Batta, Dost, Comet",
    ],
    tips: [
      "වෝල්ටීයතා අඩුවීම් වැළැක්වීමට බැටරි කේබල් සහ Terminal පිරිසිදුව තබා ගන්න.",
      "24V ද්විත්ව බැටරි පද්ධතිවල බැටරි දෙකම එකම තත්ත්වයේ තිබිය යුතුය.",
    ],
  },
];

export default function SinhalaVehicleTypesPage() {
  return (
    <>
      <PageHero
        eyebrow="ගැළපුම සහ සවිකිරීම"
        title="වාහන බැටරි ගැළපුම් මාර්ගෝපදේශය"
        description="සෑම වාහන කාණ්ඩයකටම ආවේණික විදුලි අවශ්‍යතා සහ බැටරි ප්‍රමිතීන් ඇත. ඔබේ වාහනයට නිවැරදිවම ගැළපෙන බැටරිය තෝරා ගන්නා ආකාරය මෙතැනින් දැනගන්න."
        breadcrumbs={[
          { label: "මුල් පිටුව", href: "/si" },
          { label: "වාහන වර්ග", href: "/si/vehicle-types" },
        ]}
        highlights={[
          { label: "ආවරණය වන වාහන", value: "කාර්, ත්‍රීවීල්, E-Bikes, වාණිජ" },
          { label: "ගැළපුම් සහතිකය", value: "100% තහවුරු කරන ලද" },
          { label: "පරීක්ෂාව", value: "වෙළඳසැලේදී නොමිලේ" },
          { label: "ප්‍රමිතිය", value: "JIS සහ DIN" },
        ]}
      />

      <section className="bg-[#F4F1EA] py-12 sm:py-16 border-b border-slate-200">
        <Container>
          <div className="space-y-8">
            {vehicleGuidesSi.map((g) => (
              <article
                key={g.id}
                id={g.id}
                className="scroll-mt-24 rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200"
              >
                <span className="inline-block rounded bg-red-50 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-[#105452] border border-red-100 mb-2">
                  {g.badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#105452]">{g.title}</h2>
                <p className="mt-1 text-sm font-bold text-slate-700">{g.headline}</p>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">{g.summary}</p>

                <div className="mt-4 rounded-lg bg-blue-50/70 p-4 border border-blue-100 text-xs text-slate-700">
                  <span className="font-bold text-[#105452] block mb-1">ශ්‍රී ලාංකික ධාවන තත්ත්වය:</span>
                  {g.context}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-slate-100 pt-5">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      නිර්දේශිත බැටරි ප්‍රමිතීන්:
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {g.specs.map((s) => (
                        <li key={s} className="flex items-start gap-1.5">
                          <Check className="h-3.5 w-3.5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      ජනප්‍රිය වාහන මාදිලි:
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {g.models.map((m) => (
                        <li key={m} className="flex items-start gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#105452] shrink-0 mt-1.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    සවිකිරීමට පෙර පරීක්ෂා කළ යුතු කරුණු:
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {g.tips.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <AlertTriangle className="h-3.5 w-3.5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#171B20] p-8 text-white text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-black text-white">
              ඔබේ වාහනයට ගැළපෙන බැටරිය තහවුරු කර ගන්න
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              අපගේ මොරටුව කණ්ඩායම අමතා හෝ WhatsApp පණිවිඩයක් යවා නිවැරදි බැටරිය සහ මිල ගණන් දැනගන්න.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/si/batteries"
                className="inline-flex items-center gap-2 rounded-md bg-[#105452] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0B3D3B] transition-colors"
              >
                <span>සියලුම බැටරි බලන්න</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/si/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
              >
                <span>අප අමතන්න</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
