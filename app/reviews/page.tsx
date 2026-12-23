import { cookies } from "next/headers";
import { PublicLayout } from "@/components/PublicLayout";
import { ReviewsSection } from "@/components/ReviewsSection";
import { getReviews, getSiteSettings } from "@/lib/data";
import { serviceMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const generateMetadata = serviceMetadata("/reviews");

type ReviewsPageProps = { searchParams?: Promise<{ __locale?: string }> };

export default async function ReviewsPage({ searchParams }: ReviewsPageProps) {
  const [settings, reviews, params, cookieStore] = await Promise.all([
    getSiteSettings(), getReviews(true), searchParams, cookies(),
  ]);
  const locale: Locale = params?.__locale === "en" || cookieStore.get("NEXT_LOCALE")?.value === "en" ? "en" : "ar";
  const isEnglish = locale === "en";

  return (
    <PublicLayout settings={settings} locale={locale}>
      <main className="pt-24 bg-[#F9F8F6]" dir={isEnglish ? "ltr" : "rtl"}>
        <section className="mx-auto max-w-[1400px] px-6 pt-12 pb-2 md:px-8">
          <div className="rounded-3xl border border-[#d0a755]/30 bg-white px-6 py-10 text-center shadow-sm md:px-12">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#d0a755]">
              {isEnglish ? "Real experiences from our customers" : "تجارب حقيقية من عملائنا"}
            </p>
            <h1 className="text-3xl font-black tracking-tight text-[#1a2b3c] md:text-5xl">
              {isEnglish ? "Limo Egypt customer reviews" : "تقييمات عملاء ليمو مصر"}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#1a2b3c]/70 md:text-lg">
              {isEnglish
                ? "Tell future travelers about your experience. Your review is checked by our team before it appears publicly."
                : "شارك تجربتك مع المسافرين القادمين. يراجع فريقنا التقييم قبل ظهوره بشكل عام على الموقع."}
            </p>
          </div>
        </section>
        <ReviewsSection locale={locale} initialReviews={reviews} />
      </main>
    </PublicLayout>
  );
}
