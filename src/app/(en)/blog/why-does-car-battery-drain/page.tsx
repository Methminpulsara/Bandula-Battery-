import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, AlertTriangle, ArrowRight, BookOpen } from "lucide-react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Does a Car Battery Drain? Causes & Solutions | Bandula Battery",
  description:
    "Find out why car batteries go flat, whether leaving headlights on drains the battery, common battery warning signs and how to prevent unexpected battery failure.",
  path: "/blog/why-does-car-battery-drain",
  siPath: "/si/blog/why-does-car-battery-drain",
  enPath: "/blog/why-does-car-battery-drain",
  keywords: [
    "why does my car battery keep draining",
    "why does a car battery go flat",
    "car battery draining overnight",
    "do headlights drain a car battery",
    "does leaving car lights on drain battery",
    "interior lights draining car battery",
    "car battery dead after parking overnight",
    "car battery discharge causes",
    "car battery not holding charge",
    "car battery keeps dying",
    "car battery problems Sri Lanka",
    "car battery service Moratuwa",
  ],
});

const tocItems = [
  { id: "how-battery-works", label: "How Does a Car Battery Work?" },
  { id: "lights-drain", label: "Do Car Lights Drain the Battery If Left On?" },
  { id: "headlights-overnight", label: "Can Leaving Headlights On Drain the Battery Overnight?" },
  { id: "common-causes", label: "Other Common Reasons a Car Battery Goes Flat" },
  { id: "parasitic-drain", label: "What Is Parasitic Battery Drain?" },
  { id: "warning-signs", label: "Warning Signs of a Weak or Discharging Battery" },
  { id: "what-to-do", label: "What Should You Do If Your Car Battery Goes Flat?" },
  { id: "how-to-prevent", label: "How Can You Prevent Your Car Battery From Draining?" },
  { id: "new-battery", label: "Will Installing a New Battery Solve the Problem?" },
  { id: "faq", label: "Car Battery Problems: Common Questions Answered" },
];

const commonCauses = [
  {
    title: "1. An old or deteriorated battery",
    text: "Automotive batteries wear down over time. As internal plates age and lose active capacity, the battery can no longer hold a full charge and may go flat quickly after parking.",
  },
  {
    title: "2. Faulty alternator or charging-system problems",
    text: "If the alternator, voltage regulator, or drive belt is faulty, the battery is not recharged properly while driving. Even a healthy battery will eventually discharge.",
  },
  {
    title: "3. Parasitic battery drain after switching off the engine",
    text: "An electrical component or module continues drawing more current than normal after the car is parked and locked.",
  },
  {
    title: "4. Interior lights or boot lights remaining on",
    text: "A door that is not fully latched, a stuck switch, or a cabin/boot light left switched on can quietly drain the battery overnight.",
  },
  {
    title: "5. Dash cameras, chargers, or aftermarket accessories",
    text: "Accessories wired to constant 12V power—such as parking-mode dash cameras, phone chargers, or aftermarket audio units—can draw power even when the ignition is off.",
  },
  {
    title: "6. Frequent short-distance driving",
    text: "Starting the engine uses a burst of electrical energy. Very short trips may not give the alternator enough time to recharge what was used, especially with air conditioning and headlights running.",
  },
  {
    title: "7. A vehicle parked unused for an extended period",
    text: "Modern vehicles maintain small standby loads for security and memory systems. Left parked for weeks without driving or maintenance charging, a battery can gradually discharge.",
  },
  {
    title: "8. Loose or corroded battery terminals",
    text: "Corrosion or loose clamps restrict electrical flow between the battery and the starter motor or alternator, preventing proper charging and causing starting failures.",
  },
  {
    title: "9. Faulty relays, switches, or electrical components",
    text: "A sticking relay or faulty control switch can keep a fan, fuel pump, or lighting circuit powered after the key is removed.",
  },
  {
    title: "10. Incorrect battery specification or unsuitable replacement",
    text: "Installing a battery with lower capacity (Ah) or cranking output than the vehicle requires—or using a standard battery where an AGM or EFB battery is specified—can lead to premature discharge.",
  },
];

const faqs = [
  {
    q: "1. Will leaving my car headlights on drain the battery?",
    a: "Yes. Headlights draw significant electrical current. If they remain on while the engine is switched off, they will discharge the battery over time.",
  },
  {
    q: "2. Can interior lights drain a car battery overnight?",
    a: "Yes, especially if the battery is already aged or partially discharged, or if multiple cabin or boot lights stay on all night without an automatic shut-off feature.",
  },
  {
    q: "3. How long can car lights stay on before the battery goes flat?",
    a: "There is no single universal time. It depends on the wattage of the lights (halogen vs. LED), the battery's capacity and health, other active electrical loads, and whether the vehicle has an automatic battery-saver shut-off.",
  },
  {
    q: "4. Why does my car battery die overnight?",
    a: "Common reasons include lights or accessories left on, a weak battery that can no longer hold a charge, parasitic electrical drain, or an alternator that did not recharge the battery during your last drive.",
  },
  {
    q: "5. Can a car battery drain even when the engine is off?",
    a: "Yes. Small standby draws for clocks, security systems, and control modules are normal, but an abnormal parasitic drain—such as a stuck relay or hardwired accessory—can discharge the battery while parked.",
  },
  {
    q: "6. Why does my car battery keep dying after being replaced?",
    a: "If a new battery keeps going flat, the underlying issue is often a charging-system fault (such as a failing alternator), parasitic electrical drain, loose/corroded terminals, or an incorrect battery specification.",
  },
  {
    q: "7. Does idling recharge a car battery?",
    a: "Idling provides some charging current, but alternators generally produce more consistent output at normal driving speeds. Relying only on brief idling is often not enough to fully recharge a deeply discharged battery.",
  },
  {
    q: "8. Will driving my car recharge a weak battery?",
    a: "A longer drive can recharge a healthy battery that was simply discharged by lights left on. However, if the battery is worn out or the alternator is faulty, driving will not restore it.",
  },
  {
    q: "9. Can a faulty alternator cause battery discharge?",
    a: "Yes. The alternator powers the vehicle's electrical systems and recharges the battery while the engine runs. If it undercharges or fails, the car runs on battery power until the battery goes flat.",
  },
  {
    q: "10. Why does my car click but not start?",
    a: "Rapid clicking or a single click when turning the key or pressing the start button usually means the battery lacks enough power to engage the starter motor, or there is a poor/corroded terminal connection.",
  },
  {
    q: "11. Can a dash camera drain my car battery?",
    a: "Yes, if it is connected to a permanent 12V socket or hardwired for parking mode without a working low-voltage cut-off.",
  },
  {
    q: "12. How do I know whether my battery or alternator is faulty?",
    a: "A professional battery conductance test and alternator charging-voltage check can measure both battery state-of-health and charging output accurately.",
  },
  {
    q: "13. Should I replace a battery that repeatedly goes flat?",
    a: "Have the battery and charging system tested first. Replace the battery if it fails testing, but fix any alternator or parasitic drain issue so the new battery does not fail too.",
  },
  {
    q: "14. Can a weak battery affect vehicle electrical systems?",
    a: "Yes. Low voltage can cause dim lights, erratic warning indicators, sluggish windows, or electronic module glitches in modern vehicles.",
  },
  {
    q: "15. How can I arrange car battery assistance from Bandula Battery?",
    a: "Call 011-2641053 or message us on WhatsApp. We offer battery testing, charging, replacement, home battery delivery and installation (subject to location and availability), and 24/7 emergency roadside battery assistance.",
  },
];

export default function WhyDoesCarBatteryDrainPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Why Does a Car Battery Keep Draining? Common Causes, Warning Signs & Solutions",
    description:
      "Find out why car batteries go flat, whether leaving headlights on drains the battery, common battery warning signs and how to prevent unexpected battery failure.",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    author: {
      "@type": "Organization",
      name: businessConfig.displayName,
    },
    publisher: {
      "@type": "Organization",
      name: businessConfig.displayName,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/why-does-car-battery-drain`,
    },
  };

  const whatsappUrl = `${businessConfig.contact.whatsappHref}?text=${encodeURIComponent(
    "Hello Bandula Battery, my car battery keeps draining and I would like assistance."
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <PageHero
        eyebrow="Car Battery Guide"
        title="Why Does a Car Battery Keep Draining?"
        description="Common causes, warning signs, and practical solutions when your car battery goes flat—written for vehicle owners in Sri Lanka."
        breadcrumbs={[
          { label: "Why Does a Car Battery Drain?", href: "/blog/why-does-car-battery-drain" },
        ]}
      />

      <article className="bg-white py-10 sm:py-14 border-b border-slate-200">
        <Container className="max-w-4xl">
          {/* Introduction */}
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
            <p>
              A car battery supplies the electrical power needed to start the engine and operate
              your vehicle&apos;s electrical systems. When the engine is running, the alternator
              normally supplies electrical power and recharges the battery so it is ready for the
              next start.
            </p>
            <p>
              However, electrical accessories left on, charging-system faults, battery
              deterioration, and unwanted electrical drain can leave a vehicle unable to start.
              Identifying the actual cause is important before replacing a battery—otherwise a new
              battery can go flat for the exact same reason.
            </p>
          </div>

          {/* Table of Contents */}
          <nav
            aria-label="Article table of contents"
            className="my-8 rounded-xl border border-slate-200 bg-[#F4F1EA] p-5 sm:p-6"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#171B20] mb-3">
              <BookOpen className="h-4 w-4 text-[#105452]" aria-hidden="true" />
              <span>In This Guide</span>
            </div>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs sm:text-sm">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="font-medium text-[#171B20] hover:text-[#105452] hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-10 text-sm sm:text-base leading-relaxed text-slate-700">
            {/* Section A */}
            <section id="how-battery-works" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                How Does a Car Battery Work?
              </h2>
              <p>
                Your 12V car battery stores chemical energy and converts it into electrical energy
                when you turn the key or press the start button. Its main job is to power the{" "}
                <strong>starter motor</strong>, which cranks the engine until it starts running.
              </p>
              <p>
                Once the engine is running, the <strong>alternator</strong> takes over supplying
                electrical power to your headlights, air conditioning blower, infotainment system,
                and control modules, while simultaneously recharging the battery. A battery can
                still become discharged if it is drained faster than it is recharged, if it is not
                charged properly, or if it has aged and lost its ability to hold a charge.
              </p>
            </section>

            {/* Section B */}
            <section id="lights-drain" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                Do Car Lights Drain the Battery If Left On?
              </h2>
              <p>
                <strong>Yes.</strong> If headlights or other lights remain switched on while the
                engine is off, they draw electrical energy directly from the battery.
              </p>
              <p>Common lights that can discharge a battery include:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Headlights left on</li>
                <li>Parking lights left on</li>
                <li>Interior cabin lights and reading lights</li>
                <li>Boot/trunk lights (for example, if the boot is not closed properly)</li>
                <li>Glove-box lights</li>
                <li>Fog lights</li>
              </ul>
              <p>
                The time required to discharge a battery is not the same for every vehicle. It
                depends on the type and electrical consumption of the lights, the battery&apos;s
                capacity and current condition, how long the lights stay on, other electrical loads,
                and whether the vehicle has an automatic light-off or battery-protection system.
                Some modern vehicles automatically switch off certain lights to protect the
                battery, while others do not.
              </p>
            </section>

            {/* Section C */}
            <section id="headlights-overnight" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                Can Leaving Headlights On Drain the Battery Overnight?
              </h2>
              <p>
                <strong>Yes, leaving headlights on overnight can drain a car battery.</strong>{" "}
                Headlights consume significant electrical power, and leaving them on for several
                hours can heavily discharge a battery—particularly if the battery is already weak
                or has limited remaining capacity—leaving the vehicle unable to start the next
                morning.
              </p>
              <p>
                Some vehicles include an automatic headlight-off feature depending on the model and
                light-switch settings, which may turn the lights off after you lock the car. If
                your vehicle does not have this feature (or if it is overridden), the headlights
                will continue drawing power until the battery is depleted.
              </p>
            </section>

            {/* Section D */}
            <section id="common-causes" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                Other Common Reasons a Car Battery Goes Flat
              </h2>
              <p>
                Repeated battery discharge is not always caused by a faulty battery. Common causes
                include:
              </p>
              <div className="space-y-3">
                {commonCauses.map((cause) => (
                  <div
                    key={cause.title}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#171B20]">{cause.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">{cause.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section E */}
            <section id="parasitic-drain" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                What Is Parasitic Battery Drain?
              </h2>
              <p>
                Parasitic drain is electrical current continuing to be drawn from the battery after
                the vehicle has been switched off. A small standby draw is normal because modern
                vehicles keep electronic memories, clocks, and security functions active.
              </p>
              <p>
                However, an abnormal or excessive electrical draw can discharge a battery while the
                vehicle is parked. Possible causes include faulty relays, wiring faults, aftermarket
                audio equipment, hardwired dash cameras, interior lights that stay on, or vehicle
                modules that fail to enter their normal sleep mode.
              </p>
              <p>
                Identifying the source of an abnormal drain typically requires a technician to
                perform a proper electrical drain test. Avoid probing electrical circuits or pulling
                random fuses without proper knowledge, as this can trigger warning codes or damage
                sensitive electronics.
              </p>
            </section>

            {/* Section F */}
            <section id="warning-signs" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                What Are the Warning Signs of a Weak or Discharging Car Battery?
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Slow engine cranking when starting</li>
                <li>A clicking sound when turning the key or pressing start</li>
                <li>Dim headlights at idle or before starting</li>
                <li>Dashboard lights becoming weak or flickering</li>
                <li>Repeated need for jump-starting</li>
                <li>Electrical accessories behaving unusually</li>
                <li>The battery or charging-system warning light appearing on the dashboard</li>
              </ul>
              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs sm:text-sm text-amber-900">
                <strong>Important:</strong> A battery or charging-system warning light on your
                dashboard often indicates a charging-system fault (such as an alternator issue) and
                should not automatically be assumed to mean the battery itself needs replacing.
              </p>
            </section>

            {/* Section G */}
            <section id="what-to-do" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                What Should You Do If Your Car Battery Goes Flat?
              </h2>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>Make sure the vehicle is parked in a safe location.</li>
                <li>Switch off unnecessary electrical accessories.</li>
                <li>Check whether headlights, interior lights, or accessories were left on.</li>
                <li>Avoid repeated starting attempts if the battery is clearly weak.</li>
                <li>Consult your vehicle manufacturer&apos;s instructions before attempting a jump-start.</li>
                <li>Request professional battery assistance if the cause is unclear.</li>
                <li>Arrange a proper battery and charging-system inspection.</li>
              </ol>
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-xs sm:text-sm text-red-900 flex items-start gap-2.5">
                <AlertTriangle className="h-5 w-5 text-[#105452] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong>Safety Warning:</strong> Never attempt to jump-start a visibly damaged,
                  swollen, leaking, or otherwise unsafe battery. Incorrect jump-starting procedures
                  can cause injury or vehicle damage, and you should never disconnect battery
                  terminals while the engine is running.
                </div>
              </div>
            </section>

            {/* Section H */}
            <section id="how-to-prevent" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                How Can You Prevent Your Car Battery From Draining?
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Turn off headlights and interior lights when leaving the vehicle</li>
                <li>Ensure all doors, the boot, and the glove box are properly closed</li>
                <li>Unplug 12V chargers and accessories where appropriate</li>
                <li>Check dash cameras and aftermarket accessories for parking-mode power draw</li>
                <li>Keep battery terminals clean and securely tightened</li>
                <li>Avoid leaving a vehicle unused for long periods without appropriate battery care</li>
                <li>Arrange periodic battery testing</li>
                <li>Have the charging system checked if a battery repeatedly discharges</li>
                <li>Use the correct battery specification for your vehicle</li>
              </ul>
            </section>

            {/* Section I */}
            <section id="new-battery" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                Will Installing a New Battery Solve the Problem?
              </h2>
              <p>
                A new battery will solve the problem when the existing battery has deteriorated or
                failed its load/conductance tests. However, a new battery may also discharge if the
                vehicle has an alternator fault, excessive parasitic drain, or another electrical
                problem. Checking both the battery and the charging system before replacement helps
                prevent repeat breakdowns.
              </p>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="scroll-mt-24 space-y-5 pt-4 border-t border-slate-200">
              <h2 className="text-xl sm:text-2xl font-black text-[#171B20]">
                Car Battery Problems: Common Questions Answered
              </h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-slate-200 bg-[#F4F1EA] p-4 sm:p-5"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#171B20]">{faq.q}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Local Service Connection & CTA */}
            <section className="rounded-2xl bg-[#171B20] p-6 sm:p-8 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D87943] mb-1">
                {businessConfig.displayName} · {businessConfig.address.compact}
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Need Help With a Car Battery That Keeps Going Flat?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                Contact us at {businessConfig.address.full} ({businessConfig.address.landmark}) for
                car battery testing, battery charging, battery replacement, vehicle battery
                assistance,{" "}
                <Link
                  href="/home-battery-delivery-installation"
                  className="underline text-[#D87943] hover:text-white"
                >
                  home battery delivery and installation
                </Link>{" "}
                (subject to location and availability), or separate{" "}
                <strong>24/7 emergency roadside battery assistance</strong>.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={businessConfig.contact.telHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#105452] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0B3D3B] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now ({businessConfig.contact.phoneDisplay})</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#166534] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-4 text-xs text-slate-300">
                <Link href="/batteries" className="inline-flex items-center gap-1 hover:text-white">
                  <span>Browse Car Batteries</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/home-battery-delivery-installation"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  <span>Home Battery Delivery &amp; Installation</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-1 hover:text-white">
                  <span>Contact &amp; Directions</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>
        </Container>
      </article>
    </>
  );
}
