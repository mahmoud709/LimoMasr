import { serviceMetadata } from "@/lib/seo";
export const generateMetadata = serviceMetadata("/contact");
import { PublicLayout } from "@/components/PublicLayout";
import { ContactForm } from "@/components/ContactForm";
import { getSiteSettings, getContactSettings } from "@/lib/data";
import {
  FaMapMarkerAlt,
  FaCar,
  FaPlane,
  FaWhatsapp,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { buildWhatsappUrl } from "@/lib/utils";
import { siteText, ui } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { cookies } from "next/headers";

type ContactSearchParams = {
  __locale?: string | string[];
  lang?: string | string[];
};

export default async function ContactPage({
  searchParams,
}: {
    searchParams?: Promise<ContactSearchParams>;
}) {
  const searchParamsResolved: ContactSearchParams =
    await (searchParams ?? Promise.resolve<ContactSearchParams>({}));

  const [settings, contact] = await Promise.all([getSiteSettings(), getContactSettings()]);

  const cookieStore = await cookies();

  // Get locale from URL first, then cookie, then fallback to Arabic
  const localeParam =
    searchParamsResolved.__locale ?? searchParamsResolved.lang;

  const localeValue =
    typeof localeParam === "string"
      ? localeParam
      : Array.isArray(localeParam)
        ? localeParam[0]
        : cookieStore.get("NEXT_LOCALE")?.value || "ar";

  // Make sure locale is always a supported locale
  const locale: Locale = localeValue === "en" ? "en" : "ar";

  const content = siteText(settings, locale);
  const t = ui[locale];

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    content.address
  )}&output=embed`;

  return (
    <PublicLayout settings={settings} locale={locale}>
      <main
        className="w-full relative z-10 bg-[#F9F8F6]"
        dir={locale === "en" ? "ltr" : "rtl"}
      >
        {/* Hero Banner */}
        <section className="relative w-full h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden pt-20">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
              alt="Limo Egypt Contact"
              className="w-full h-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          <div className="relative z-10 w-full max-w-[800px] mx-auto px-6 animate-reveal-1">
            <div className="bg-[#1a2b3c]/90 backdrop-blur-md rounded-[2rem] p-8 md:p-12 text-center border border-white/10 shadow-2xl">
              <h1 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
                {t.contactPage.title}
              </h1>

              <p className="text-base md:text-lg text-white/80 font-light leading-relaxed max-w-2xl mx-auto">
                {t.contactPage.subtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-6 md:px-8 pt-12" dir={locale === "en" ? "ltr" : "rtl"}><h2 className="text-2xl md:text-3xl font-black text-[#1a2b3c]">{locale === "en" ? "Before you contact us" : "\u0642\u0628\u0644 \u0623\u0646 \u062a\u062a\u0648\u0627\u0635\u0644"}</h2><p className="mt-4 leading-8 text-[#1a2b3c]/75">{locale === "en" ? "Prepare your travel details so the team can understand the request clearly and discuss the suitable arrangement with you." : "\u062c\u0647\u0632 \u062a\u0641\u0627\u0635\u064a\u0644 \u0631\u062d\u0644\u062a\u0643 \u062d\u062a\u0649 \u064a\u0641\u0647\u0645 \u0627\u0644\u0641\u0631\u064a\u0642 \u0637\u0644\u0628\u0643 \u0628\u0648\u0636\u0648\u062d."}</p><ul className="mt-5 grid gap-3 md:grid-cols-3 list-disc ps-6"><li>{locale === "en" ? "Your travel dates" : "\u062a\u0648\u0627\u0631\u064a\u062e \u0627\u0644\u0631\u062d\u0644\u0629"}</li><li>{locale === "en" ? "The route or city" : "\u0627\u0644\u0645\u0633\u0627\u0631 \u0623\u0648 \u0627\u0644\u0645\u062f\u064a\u0646\u0629"}</li><li>{locale === "en" ? "Number of passengers" : "\u0639\u062f\u062f \u0627\u0644\u0645\u0633\u0627\u0641\u0631\u064a\u0646"}</li></ul></section>

        {/* Contact Section */}
        <section className="mx-auto max-w-[1400px] px-6 md:px-8 py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-2 animate-reveal-2">
            {/* Contact Form */}
            <ContactForm t={t.contactPage} />

            {/* Luxury Contact Card */}
            <div className="bg-[#1a2b3c] rounded-[2rem] p-8 md:p-10 text-white flex flex-col justify-center gap-8 shadow-2xl relative overflow-hidden border border-[#d0a755]/20 h-full text-start">
              <div
                className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at top right, #d0a755 0%, transparent 50%)",
                }}
              ></div>

              {/* Address */}
              <div className="relative z-10 flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-inner">
                  <FaMapMarkerAlt className="w-6 h-6 text-[#d0a755]" />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-black tracking-[0.2em] text-[#d0a755] uppercase">
                    {t.contactPage.hq}
                  </span>

                  <p className="font-medium text-lg text-white/90 leading-relaxed">
                    {contact?.address || "\u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u062d\u0627\u0644\u064a\u064b\u0627"}
                  </p>
                </div>
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

              {/* Email Address */}
              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between group">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#d0a755]/10 transition-colors shadow-inner">
                    <FaEnvelope className="w-6 h-6 text-[#d0a755]" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-black tracking-[0.2em] text-[#d0a755] uppercase">
                      {t.contactPage.emailLabel}
                    </span>

                    <a
                      href="mailto:info@limo-egypt.com"
                      dir="ltr"
                      className="font-bold text-left text-2xl font-outfit text-white tracking-widest hover:text-[#d0a755] transition-colors"
                    >
                      info@limo-egypt.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

              {/* Car WhatsApp */}
              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between group">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#d0a755]/10 transition-colors shadow-inner">
                    <FaCar className="w-6 h-6 text-[#d0a755]" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-black tracking-[0.2em] text-[#d0a755] uppercase">
                      {t.carNumber}
                    </span>

                    <p
                      dir="ltr"
                      className="font-bold text-left text-2xl font-outfit text-white tracking-widest"
                    >
                      {contact?.whatsappCarNumber || "\u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u062d\u0627\u0644\u064a\u064b\u0627"}
                    </p>
                  </div>
                </div>

                <a
                  href={contact?.whatsappCarNumber ? buildWhatsappUrl(contact.whatsappCarNumber, "") : "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full md:w-auto flex items-center justify-center gap-3 bg-white/10 border border-white/20 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-[#d0a755] hover:text-[#1a2b3c] hover:border-[#d0a755] hover:shadow-[0_10px_20px_rgba(208,167,85,0.2)] hover:-translate-y-1 transition-all"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  {t.whatsapp}
                </a>
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

              {/* Service WhatsApp */}
              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between group">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#d0a755]/10 transition-colors shadow-inner">
                    <FaPlane className="w-6 h-6 text-[#d0a755]" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-black tracking-[0.2em] text-[#d0a755] uppercase">
                      {t.serviceNumber}
                    </span>

                    <p
                      dir="ltr"
                      className="font-bold text-left text-2xl font-outfit text-white tracking-widest"
                    >
                      {contact?.whatsappServiceNumber || "\u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u062d\u0627\u0644\u064a\u064b\u0627"}
                    </p>
                  </div>
                </div>

                <a
                  href={contact?.whatsappServiceNumber ? buildWhatsappUrl(contact.whatsappServiceNumber, "") : "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full md:w-auto flex items-center justify-center gap-3 bg-white/10 border border-white/20 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-[#d0a755] hover:text-[#1a2b3c] hover:border-[#d0a755] hover:shadow-[0_10px_20px_rgba(208,167,85,0.2)] hover:-translate-y-1 transition-all"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  {t.whatsapp}
                </a>
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

              {/* Social Links */}
              <div className="relative z-10 flex flex-col items-center justify-center gap-4">
                <span className="text-xs font-black tracking-[0.2em] text-[#d0a755] uppercase">
                  {t.contactPage.followUs}
                </span>

                <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                  {[
                    {
                      icon: (
                        <FaYoutube className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                      ),
                      url: contact?.socialLinks?.youtube || "#",
                    },
                    {
                      icon: (
                        <FaLinkedinIn className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                      ),
                      url: contact?.socialLinks?.linkedin || "#",
                    },
                    {
                      icon: (
                        <FaTiktok className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                      ),
                      url: contact?.socialLinks?.tiktok || "#",
                    },
                    {
                      icon: (
                        <FaInstagram className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                      ),
                      url: contact?.socialLinks?.instagram || "#",
                    },
                    {
                      icon: (
                        <FaFacebookF className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                      ),
                      url: contact?.socialLinks?.facebook || "#",
                    },
                    {
                      icon: (
                        <FaWhatsapp className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                      ),
                      url: contact?.socialLinks?.whatsapp || "#",
                    },
                  ].map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#d0a755] hover:border-[#d0a755] hover:text-[#1a2b3c] hover:-translate-y-1 transition-all shadow-inner group"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 bg-white rounded-[2.5rem] p-3 shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-black/5 animate-reveal-3">
            <iframe
              title={
                locale === "en"
                  ? "Limo Egypt Location"
                  : "موقع ليمو مصر"
              }
              src={mapUrl}
              className="w-full h-[450px] rounded-[2rem] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
    </PublicLayout>
  );
}