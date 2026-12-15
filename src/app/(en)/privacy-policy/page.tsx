import type { Metadata } from "next";
import type { ReactNode } from "react";
import Container from "@/components/shared/container";
import PageHero from "@/components/shared/page-hero";
import { CookiePreferencesButton } from "@/components/shared/CookieConsent";
import { businessConfig } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";

const LAST_UPDATED = "2 December 2026";

export const metadata: Metadata = buildPageMetadata({
  title: `Privacy Policy – ${businessConfig.displayName}`,
  description: `Privacy Policy explaining how ${businessConfig.legalName} handles website enquiries, analytics, cookies and visitor information.`,
  path: "/privacy-policy",
  siPath: "/si/privacy-policy",
  enPath: "/privacy-policy",
});

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-bold text-[#171B20]">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function ExternalPolicyLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy & Cookies"
        title="Privacy Policy"
        description={`How ${businessConfig.legalName} handles website visits, customer enquiries and optional analytics.`}
        breadcrumbs={[{ label: "Privacy Policy", href: "/privacy-policy" }]}
      />

      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <Container className="max-w-3xl">
          <div className="space-y-8 text-sm leading-relaxed text-slate-700">
            <div className="rounded-sm border border-[#E2DED5] bg-[#F5F2EB] p-5">
              <p className="font-bold text-[#17191C]">Policy information</p>
              <p className="mt-2">
                <strong>Last updated:</strong> {LAST_UPDATED}
              </p>
              <p className="mt-1">
                <strong>Main Business:</strong> {businessConfig.legalName} (Moratuwa: {businessConfig.address.full}).
              </p>
              <p className="mt-1">
                <strong>Mount Lavinia Branch:</strong> {businessConfig.branches["mount-lavinia"].name} ({businessConfig.branches["mount-lavinia"].address.full}).
              </p>
              <p className="mt-1">
                <strong>Privacy &amp; Enquiry Telephone:</strong>{" "}
                <a
                  href={businessConfig.privacyTelHref}
                  className="font-semibold text-[#17191C] underline underline-offset-2 hover:text-[#F05A28]"
                >
                  {businessConfig.privacyPhone}
                </a>
              </p>
            </div>

            <PolicySection title="1. Who we are and what this policy covers">
              <p>
                This website is operated by {businessConfig.legalName} (&quot;Bandula Battery&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;),
                together with our Mount Lavinia branch, {businessConfig.branches["mount-lavinia"].name}.
                This policy explains how we handle information when you visit our website, contact us by
                telephone or WhatsApp, use the website enquiry form, or interact with features such as
                the embedded Google Map.
              </p>
              <p>
                Our website provides information about automotive batteries, vehicle compatibility,
                accessories and related services. The website enquiry form does not take card payments
                or complete an online checkout.
              </p>
            </PolicySection>

            <PolicySection title="2. Information you may provide to us">
              <p>Depending on how you contact us, you may provide:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Your name and contact telephone number.</li>
                <li>The type of product or service you are asking about.</li>
                <li>Vehicle details, such as make, model, year or battery information, if you choose to provide them.</li>
                <li>The details of your question, quote request or service enquiry.</li>
                <li>Your email address and the contents of an email if you contact us by email.</li>
              </ul>
              <p>
                Please do not send passwords, one-time passcodes, payment-card details or other highly
                sensitive information through the website enquiry form or WhatsApp.
              </p>
            </PolicySection>

            <PolicySection title="3. How the website enquiry form works">
              <p>
                The enquiry form asks for your name, telephone number, enquiry type, optional vehicle
                details and message. Based on the current website implementation, the form prepares a
                WhatsApp message and opens WhatsApp for you to review. You must choose to send that
                message in WhatsApp; the form does not itself submit the details to a Bandula Battery
                website database.
              </p>
              <p>
                If you send the message, the information is received by Bandula Battery through WhatsApp.
                WhatsApp/Meta may also process information under its own terms and privacy policy. You
                can instead contact us by telephone or email if you do not want to use WhatsApp.
              </p>
              <p>
                You can review or edit the prepared message before sending it. Only include information
                that is relevant to your enquiry.
              </p>
            </PolicySection>

            <PolicySection title="4. Why we use enquiry information">
              <p>We use information you provide for reasonable business purposes, including to:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Respond to questions and provide product or service information.</li>
                <li>Check a vehicle or battery requirement when you ask us to do so.</li>
                <li>Prepare quotations and discuss availability, delivery or installation requests.</li>
                <li>Provide customer support and handle follow-up questions, complaints or warranty-related enquiries.</li>
                <li>Maintain appropriate business, transaction and accounting records where relevant.</li>
              </ul>
              <p>
                We do not use the information in your enquiry form to send unrelated marketing messages
                unless you separately ask to receive them or otherwise agree to that use.
              </p>
            </PolicySection>

            <PolicySection title="5. Website analytics and performance measurement">
              <p>
                The current website implementation uses Vercel Web Analytics and Vercel Speed Insights
                to understand general website usage and measure technical performance. These tools are
                loaded by the website independently of the Google Analytics cookie preference banner.
              </p>
              <p>
                Vercel describes Web Analytics as using aggregated, anonymised measurement without
                third-party cookies. Vercel describes Speed Insights as collecting anonymous performance
                measurements such as route, browser, device type, operating system, network category and
                Web Vitals, without information intended to identify an individual visitor or reconstruct
                a visitor&apos;s browsing session. These services are provided by Vercel and are subject to
                Vercel&apos;s own documentation and privacy terms.
              </p>
              <p>
                We may also use Google Analytics 4 (GA4) if a valid GA4 measurement ID is configured.
                Under the current implementation, the GA4 script is loaded only after you select
                <strong> Accept </strong> on the cookie banner. If you select <strong>Decline</strong>,
                or leave the banner unanswered, GA4 is not loaded by this consent component.
              </p>
              <p>
                When you accept GA4, it may collect website usage information such as pages viewed,
                interaction events, browser and device information, approximate location and session
                information. GA4 may use analytics cookies, including cookies with names such as
                <code className="mx-1 rounded bg-slate-100 px-1 py-0.5 text-xs">_ga</code> and
                <code className="mx-1 rounded bg-slate-100 px-1 py-0.5 text-xs">_ga_*</code>.
                We do not intentionally place your enquiry message, name or phone number into GA4
                events. Please do not enter personal information into website URLs or analytics fields.
              </p>
            </PolicySection>

            <PolicySection title="6. Cookies and browser storage">
              <p>
                The cookie preference component stores your choice in your browser&apos;s local storage under
                the key{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                  bandula-battery-cookie-consent-v1
                </code>
                . This is browser local storage, not a cookie. It allows the website to remember whether
                you accepted or declined optional GA4 analytics cookies on that browser.
              </p>
              <p>
                Vercel Web Analytics is documented as not using third-party cookies. GA4 may set
                analytics cookies only after you accept the optional analytics setting, provided GA4 is
                configured on the website. Other services embedded or linked from this website may use
                their own technologies under their own policies.
              </p>
              <p>
                You can change your Google Analytics preference at any time by using the{" "}
                <CookiePreferencesButton className="inline font-bold text-[#105452] underline underline-offset-2" />
                {" "}control in the website footer. You can also clear local storage and cookies in your
                browser settings. Clearing browser storage may cause the consent banner to appear again.
              </p>
            </PolicySection>

            <PolicySection title="7. Third-party services and external links">
              <p>Some website features rely on third-party services:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>WhatsApp:</strong> used when you choose to send an enquiry message. See the{" "}
                  <ExternalPolicyLink href="https://www.whatsapp.com/legal/privacy-policy">
                    WhatsApp Privacy Policy
                  </ExternalPolicyLink>
                  .
                </li>
                <li>
                  <strong>Google Maps:</strong> an embedded map may load on pages that display our
                  location. When it loads, your browser connects to Google and Google may process
                  technical information under its own policies. See{" "}
                  <ExternalPolicyLink href="https://policies.google.com/privacy">
                    Google&apos;s Privacy Policy
                  </ExternalPolicyLink>
                  .
                </li>
                <li>
                  <strong>Google Analytics 4:</strong> optional analytics if you accept and GA4 is
                  configured. See{" "}
                  <ExternalPolicyLink href="https://policies.google.com/privacy">
                    Google&apos;s Privacy Policy
                  </ExternalPolicyLink>
                  .
                </li>
                <li>
                  <strong>Vercel:</strong> website hosting, Web Analytics and Speed Insights. See
                  Vercel&apos;s{" "}
                  <ExternalPolicyLink href="https://vercel.com/legal/privacy-policy">
                    Privacy Policy
                  </ExternalPolicyLink>
                  ,{" "}
                  <ExternalPolicyLink href="https://vercel.com/docs/analytics/privacy-policy">
                    Web Analytics privacy information
                  </ExternalPolicyLink>
                  {" "}and{" "}
                  <ExternalPolicyLink href="https://vercel.com/docs/speed-insights/privacy-policy">
                    Speed Insights privacy information
                  </ExternalPolicyLink>
                  .
                </li>
                <li>
                  <strong>Facebook:</strong> if you follow our Facebook link, you leave this website
                  and Facebook processes your visit under its own terms and privacy policy.
                </li>
              </ul>
              <p>
                Third-party websites and services are not controlled by Bandula Battery. Please review
                their policies before using them.
              </p>
            </PolicySection>

            <PolicySection title="8. When information may be shared">
              <p>
                We do not sell your personal information. We may share information with service
                providers where necessary to operate the website or communicate with you, including
                WhatsApp/Meta, Google services and Vercel as described above. We may also disclose
                information where required by law, to protect our rights, or to deal with a genuine
                business or safety issue.
              </p>
            </PolicySection>

            <PolicySection title="9. How long we keep information">
              <p>
                We keep enquiry and customer communication information only for as long as reasonably
                necessary to respond to you, provide requested products or services, deal with follow-up
                or warranty matters, maintain appropriate business records, and resolve disputes. The
                period may vary depending on the nature of the enquiry and any applicable legal or
                accounting requirements. We review information that is no longer needed and take
                reasonable steps to delete or securely dispose of it.
              </p>
              <p>
                Cookie choices remain in your browser&apos;s local storage until you change or clear them.
                Vercel and Google handle information collected through their services under their own
                retention practices and policies.
              </p>
            </PolicySection>

            <PolicySection title="10. Your choices and privacy requests">
              <p>
                You can choose whether to accept optional GA4 analytics cookies, subject to the current
                website configuration. You can also choose whether to use WhatsApp, Google Maps or other
                external services.
              </p>
              <p>
                To ask a question about information you have provided to Bandula Battery Sales And Service or Chandula Battery Sales &amp; Service, or to request
                access, correction or deletion where applicable, call us on{" "}
                <a
                  href={businessConfig.privacyTelHref}
                  className="font-semibold text-[#17191C] underline underline-offset-2 hover:text-[#F05A28]"
                >
                  {businessConfig.privacyPhone}
                </a>
                . We may need to verify your identity before acting on a request. Some records may need
                to be retained where the law or legitimate business recordkeeping requires it.
              </p>
            </PolicySection>

            <PolicySection title="11. Security">
              <p>
                We take reasonable steps to protect business communications and information we handle.
                No website, messaging service or electronic storage method can be guaranteed to be
                completely secure. Please contact us promptly if you believe information you sent to us
                has been exposed or misused.
              </p>
            </PolicySection>

            <PolicySection title="12. Children and changes to this policy">
              <p>
                This website is intended for people seeking automotive products and services. It is not
                designed to collect personal information from children. If you believe a child has sent
                us personal information, please contact us so we can review the matter.
              </p>
              <p>
                We may update this policy when our website features, service providers or business
                practices change. The latest update date will be shown at the top of this page.
              </p>
            </PolicySection>

            <div className="rounded-sm border border-[#E2DED5] bg-[#F5F2EB] p-5 text-sm">
              <p className="font-bold text-[#17191C]">{businessConfig.legalName}</p>
              <p className="mt-1 text-[#77818A]">
                Main Location: {businessConfig.address.full}
              </p>
              <p className="mt-1 text-[#77818A]">
                Mount Lavinia Branch: {businessConfig.branches["mount-lavinia"].name} — {businessConfig.branches["mount-lavinia"].address.full}
              </p>
              <p className="mt-1 text-[#77818A]">
                Telephone:{" "}
                <a
                  href={businessConfig.contact.telHref}
                  className="font-semibold text-[#17191C] underline"
                >
                  {businessConfig.contact.phoneDisplay}
                </a>
                {" · "}WhatsApp:{" "}
                <a
                  href={businessConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#17191C] underline"
                >
                  {businessConfig.contact.whatsappDisplay}
                </a>
              </p>
            </div>

            <p className="text-xs text-slate-500">
              This policy describes the website features found in the project version reviewed on {LAST_UPDATED}.
              Bandula Battery should review and update it whenever its data collection, systems, service
              providers or retention practices change. For legal compliance, have the final policy
              checked against the company&apos;s actual operations and applicable Sri Lankan law.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
