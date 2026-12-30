import { ServiceBookingGuide } from "@/components/ServiceBookingGuide";
import { serviceMetadata } from "@/lib/seo";
export const generateMetadata = serviceMetadata("/fast-track");
import { PublicLayout } from "@/components/PublicLayout";
import { SectionHeader } from "@/components/SectionHeader";
import { getFastTrackPackages, getSiteSettings, getContactSettings } from "@/lib/data";
import { cookies } from "next/headers";
import { FastTrackClient } from "./FastTrackClient";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function FastTrackPage({ searchParams }: { searchParams?: Promise<{ __locale?: string }> }) {
  const [searchParamsResolved, settings, contact, packages] = await Promise.all([
    searchParams ?? Promise.resolve<{ __locale?: string }>({}),
    getSiteSettings(),
    getContactSettings(),
    getFastTrackPackages()
  ]);
  const cookieStore = await cookies();
  const locale = ((searchParamsResolved?.__locale || cookieStore.get('NEXT_LOCALE')?.value || 'ar') as Locale);
  const currency = cookieStore.get('NEXT_CURRENCY')?.value || "USD";
  // Always use usdRate for the exchange calc — formatCurrency needs USD→EGP rate regardless of display currency
  const exchangeRate = settings.usdRate || 50;

  return (
    <PublicLayout settings={settings} whatsappType="fast_track" locale={locale}>
      <main className="mx-auto w-full max-w-7xl px-6 md:px-8 py-32 relative z-10 flex flex-col overflow-hidden">
        <div className="animate-reveal-1">
          <SectionHeader as="h1"
            eyebrow={locale === 'ar' ? "المسار السريع" : "Fast Track"}
            title={locale === 'ar' ? "فاست تراك مطار القاهرة الدولي" : "Cairo International Airport Fast Track"}
            text={locale === 'ar' ? "خدمة فاست تراك متاحة حصريًا في مطار القاهرة الدولي." : "Fast Track is available exclusively at Cairo International Airport."}
          />
        </div>

        <FastTrackClient
          packages={packages}
          whatsappNumber={contact?.whatsappServiceNumber ?? null}
          locale={locale}
          currency={currency}
          exchangeRate={exchangeRate}
        />

      <ServiceBookingGuide type="fast_track" locale={locale} settings={settings} contact={contact} />
      </main>
    </PublicLayout>
  );
}
