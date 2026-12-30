import Link from "next/link";
import type { ContactSettings, Locale } from "@/lib/types";
import { withLang } from "@/lib/i18n";

type Kind = "private-tours" | "airports" | "business-travel";
const data: Record<Locale, Record<Kind, { intro: string[]; offer: [string,string][]; faq: [string,string][]; links: [string,string][] }>> = {
  en: {
    "private-tours": { intro: ["Private tours let you shape an Egypt itinerary around the places and pace you prefer. Share the destination, dates, group size and interests so the team can discuss a practical plan with you.", "Your request can include city transfers, sightseeing days and connections between destinations. Availability, duration, price and inclusions are confirmed with the team for your specific request."], offer: [["Tailored itineraries","Discuss Cairo, Giza, Alexandria, Sharm El Sheikh, Hurghada or Luxor and choose the stops that fit your trip."],["Travel with a driver","Arrange a car with driver for the movements included in your agreed plan, with pickup and drop-off details confirmed in advance."],["Flexible details","Tell us about dates, passengers and interests so the proposal reflects your actual route."]], faq: [["Which destinations can I ask about?","The listed destinations include Cairo and Giza, Alexandria, Sharm El Sheikh, Hurghada and Luxor. Other destinations can be discussed."],["Are tickets or accommodation included?","Only what is written in the agreed offer is included. Ask the team to confirm each item."],["How is the price decided?","The quote depends on dates, route, passengers and requested services."]], links:[["/car-with-driver","Car with driver"],["/hotels","Hotels"],["/contact","Contact"]] },
    airports: { intro: ["Airport transfer service connects your arrival or departure airport with the destination you provide. Choose the airport page, then send the date, flight details and passenger information.", "The team reviews the route and service details before the arrangement is confirmed. Availability and price depend on the information in your request."], offer: [["Airport pickup","Request pickup from Cairo, Borg El Arab, Hurghada, Sharm El Sheikh or Sphinx airport, subject to confirmed service details."],["Airport drop-off","Share your departure airport and pickup point so the requested route can be reviewed clearly."],["Fast Track enquiries","Fast Track packages are available at Cairo International Airport; ask the team about the suitable package."]], faq: [["What information should I send?","Send the airport, date, flight or route details, pickup location and passenger count."],["Can I request a return transfer?","Yes, include both directions and dates in the same enquiry."],["Is Fast Track available at every airport?","The current site information lists Fast Track for Cairo International Airport only."]], links:[["/cars","Cars"],["/fast-track","Fast Track"],["/contact","Contact"]] },
    "business-travel": { intro: ["Corporate and conference transportation helps companies coordinate movements for teams, delegates and events in Egypt. Share the itinerary, locations, dates and passenger details.", "The team can review company transfers, delegation movements, conference logistics and day tours. Every route, availability detail and price is confirmed directly before booking."], offer: [["Company transfers","Plan movements between airports, hotels, offices and event locations using the route information you provide."],["Delegation logistics","Share the event schedule and passenger groups so the required transfers can be reviewed as one request."],["Day tours","Add agreed sightseeing or city movements when they are part of the requested business plan."]], faq: [["What should a company request include?","Include dates, locations, event schedule, passenger groups and known vehicle details."],["Can the route be tailored?","Yes, the team reviews the itinerary and discusses the available arrangement."],["When is the booking confirmed?","Confirmation follows agreement on details, availability and quote."]], links:[["/cars","Cars"],["/hotel-apartments","Hotel apartments"],["/contact","Contact"]] }
  },
  ar: {
  "private-tours": {
    "intro": [
      "تتيح لك الرحلات السياحية الخاصة تصميم برنامج في مصر يناسب الوجهات والوقت. أرسل التواريخ وعدد المسافرين واهتماماتك.",
      "يتم تأكيد التوافر والمدة والسعر وما يتضمنه العرض مع الفريق."
    ],
    "offer": [
      [
        "برامج حسب الطلب",
        "نناقش الوجهات ونختار المحطات المناسبة."
      ],
      [
        "سيارة بسائق",
        "نرتب التنقلات الموجودة في البرنامج."
      ],
      [
        "تفاصيل مرنة",
        "أرسل اهتماماتك للحصول على عرض مناسب."
      ]
    ],
    "faq": [
      [
        "ما الوجهات المتاحة?",
        "تشمل القاهرة والجيزة والإسكندرية وشرم الشيخ والغردقة والأقصر."
      ],
      [
        "هل تشمل التذاكر أو الإقامة?",
        "يشمل العرض فقط ما يتم الاتفاق عليه."
      ],
      [
        "كيف يحدد السعر?",
        "يعتمد العرض على التواريخ والمسار وعدد المسافرين."
      ]
    ],
    "links": [
      [
        "/car-with-driver",
        "سيارة بسائق"
      ],
      [
        "/hotels",
        "الفنادق"
      ],
      [
        "/contact",
        "تواصل معنا"
      ]
    ]
  },
  "airports": {
    "intro": [
      "تربط خدمة نقل المطار بين مطار الوصول أو المغادرة والوجهة. أرسل التاريخ وبيانات الرحلة.",
      "يراجع الفريق المسار وتفاصيل الخدمة قبل التأكيد."
    ],
    "offer": [
      [
        "الاستقبال من المطار",
        "اطلب استقبالا من المطار الذي تختاره."
      ],
      [
        "التوصيل إلى المطار",
        "أرسل مطار المغادرة ونقطة الانطلاق."
      ],
      [
        "المسار السريع",
        "تتوفر باقات المسار السريع في مطار القاهرة الدولي."
      ]
    ],
    "faq": [
      [
        "ما البيانات المطلوبة?",
        "أرسل المطار والتاريخ وبيانات الرحلة وعدد المسافرين."
      ],
      [
        "هل يمكن طلب رحلة ذهاب وعودة?",
        "نعم، أرسل الاتجاهين والتاريخين."
      ],
      [
        "هل المسار السريع متاح في كل المطارات?",
        "تذكر معلومات الموقع أنه متاح في مطار القاهرة الدولي فقط."
      ]
    ],
    "links": [
      [
        "/cars",
        "السيارات"
      ],
      [
        "/fast-track",
        "المسار السريع"
      ],
      [
        "/contact",
        "تواصل معنا"
      ]
    ]
  },
  "business-travel": {
    "intro": [
      "تساعد خدمات نقل الشركات والمؤتمرات على تنسيق تنقلات الفرق والوفود. أرسل الخط والمواقع والتواريخ.",
      "يراجع الفريق تنقلات الشركات والوفود والمؤتمرات قبل الحجز."
    ],
    "offer": [
      [
        "تنقلات الشركات",
        "تنظيم التنقل بين المطار والفندق والمكتب."
      ],
      [
        "لوجستيات الوفود",
        "أرسل جدول الفعالية ومجموعات المسافرين."
      ],
      [
        "الرحلات اليومية",
        "أضف الزيارات إذا كانت جزءا من خطة سفر العمل."
      ]
    ],
    "faq": [
      [
        "ماذا يتضمن طلب الشركة?",
        "أرسل التواريخ والمواقع وجدول الفعالية والمسافرين."
      ],
      [
        "هل يمكن تعديل المسار?",
        "نعم، يراجع الفريق الخط ويناقش الترتيب."
      ],
      [
        "متى يتم تأكيد الحجز?",
        "بعد الاتفاق على التفاصيل والتوافر والعرض."
      ]
    ],
    "links": [
      [
        "/cars",
        "السيارات"
      ],
      [
        "/hotel-apartments",
        "الشقق الفندقية"
      ],
      [
        "/contact",
        "تواصل معنا"
      ]
    ]
  }
}
};
export function ServiceInfoSections({ kind, locale, contact }: { kind: Kind; locale: Locale; contact: ContactSettings | null }) {
 const t=data[locale][kind], unavailable=locale==="en"?"Contact temporarily unavailable":"\u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u062d\u0627\u0644\u064a\u064b\u0627", whatsapp=contact?.whatsappCarNumber?"https://wa.me/"+contact.whatsappCarNumber.replace(/\D/g,""):null;
 return <>
  <div className="mt-8 grid gap-5 md:grid-cols-2"><p className="leading-8">{t.intro[0]}</p><p className="leading-8">{t.intro[1]}</p></div>
  <section className="mt-12 rounded-3xl bg-white border border-black/10 p-6 md:p-10"><h2 className="text-2xl font-bold">{locale==="en"?"What we offer":"\u0645\u0627 \u0646\u0642\u062f\u0645\u0647"}</h2><div className="mt-6 grid gap-6 md:grid-cols-3">{t.offer.map(([h,b])=><div key={h}><h3 className="text-lg font-bold">{h}</h3><p className="mt-2 leading-7">{b}</p></div>)}</div></section>
  <section className="mt-8 rounded-3xl bg-[#1a2b3c] text-white p-6 md:p-10"><h2 className="text-2xl font-bold">{locale==="en"?"How to request":"\u0643\u064a\u0641 \u062a\u0637\u0644\u0628 \u0627\u0644\u062e\u062f\u0645\u0629"}</h2><ol className="mt-6 grid gap-4 md:grid-cols-3 list-decimal ps-6"><li>{locale==="en"?"Send your request through WhatsApp or the booking form.":"\u0623\u0631\u0633\u0644 \u0637\u0644\u0628\u0643 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628 \u0623\u0648 \u0646\u0645\u0648\u0630\u062c \u0627\u0644\u062d\u062c\u0632."}</li><li>{locale==="en"?"Receive a quote tailored to your dates and details.":"\u0627\u0633\u062a\u0644\u0645 \u0639\u0631\u0636\u064b\u0627 \u064a\u0646\u0627\u0633\u0628 \u062a\u0648\u0627\u0631\u064a\u062e\u0643 \u0648\u062a\u0641\u0627\u0635\u064a\u0644\u0643."}</li><li>{locale==="en"?"Confirm the booking after reviewing the arrangement.":"\u0623\u0643\u062f \u0627\u0644\u062d\u062c\u0632 \u0628\u0639\u062f \u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u062a\u0631\u062a\u064a\u0628."}</li></ol><div className="mt-7 flex flex-wrap gap-4"><a href={whatsapp||"#"} className="rounded-xl bg-[#d0a755] text-[#1a2b3c] px-6 py-3 font-bold">{whatsapp?(locale==="en"?"Request a quote":"\u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631"):unavailable}</a>{t.links.map(([href,label])=><Link key={href} href={withLang(href,locale)} className="rounded-xl border border-white/30 px-5 py-3">{label}</Link>)}</div></section>
  <section className="mt-8"><h2 className="text-2xl font-bold">FAQ</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{t.faq.map(([q,a])=><div key={q} className="rounded-2xl bg-white border border-black/10 p-5"><h3 className="font-bold">{q}</h3><p className="mt-2 leading-7">{a}</p></div>)}</div></section>
 </>;
}

