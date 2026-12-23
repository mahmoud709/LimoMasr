import type { Car, FastTrackPackage, HotelItem, FlightRoute, ApartmentItem, Locale, SiteSettings } from "./types";

export const locales: Locale[] = ["ar", "en"];

export const ui = {
  ar: {
    home: "الرئيسية",
    cars: "السيارات",
    airports: "المطارات",
    fastTrack: "المسار السريع",
    hotels: "الفنادق",
    hotelApartments: "شقق فندقية",
    flights: "طيران",
    businessTravel: "خدمات الشركات",
    about: "من نحن",
    reviews: "تقييمات العملاء",
    contact: "تواصل معنا",
    whatsapp: "واتساب",
    bookWhatsapp: "احجز عبر واتساب",
    carBooking: "حجز ليموزين",
    bookLimo: "احجز ليموزين",
    bookFastTrack: "احجز المسار السريع",
    services: "الخدمات",
    servicesTitle: "باقات متكاملة لرحلة لا تُنسى",
    servicesText: "من استقبالك الفاخر في المطار وتسهيل الإجراءات، وحتى وصولك إلى فندقك المفضل. نوفر لك كل شيء في مكان واحد لتستمتع برحلتك دون عناء.",
    fleet: "الأسطول",
    fleetTitle: "سيارات بأسعار ظاهرة من البداية",
    fleetText: "تبدأ الأسعار من {price} ويمكن تعديلها لاحقًا من لوحة التحكم.",
    viewAllCars: "عرض كل السيارات",
    serviceCards: [
      ["ليموزين", "اختيار السيارة والتاريخ وعدد الركاب.", "/cars"],
      ["المسار السريع", "استقبال ومرافقة داخل المطارات.", "/fast-track"],
      ["فنادق", "طلب عرض إقامة حسب المدينة والميزانية.", "/stays"],
    ],
    stats: [["24/7", "خدمة عملاء VIP جاهزة دائماً"], ["VIP", "استقبال من باب الطائرة"], ["فخامة", "أرقى فنادق وسيارات مصر"]],
    seats: "حتى {count} ركاب",
    model: "موديل {year}",
    available: "متاحة",
    unavailable: "غير متاحة",
    availableModels: "الموديلات المتاحة",
    bookThisCar: "احجز هذه السيارة",
    selectCar: "اختر السيارة المناسبة",
    selectCarText: "كل فئة تعرض السعة والسعر بوضوح، ثم تنقلك لنموذج حجز سريع عبر واتساب.",
    fastTrackTitle: "مسار سريع في المطارات",
    fastTrackText: "اختر الباقة المناسبة ثم أكد الطلب مباشرة عبر رقم خدمات المسار السريع والفنادق.",
    airport: "مطار {name}",
    perPerson: "للفرد",
    hotelTitle: "اطلب عرض إقامة حسب المدينة",
    hotelText: "أرسل تاريخ الوصول والمغادرة وعدد الأفراد، وسيتم تأكيد التفاصيل عبر واتساب.",
    hotelBooking: "طلب حجز فندق",
    aboutTitle: "شركة ليمو مصر",
    aboutText: "خيارك الأول للسفر والسياحة في مصر. نقدم خدمات ليموزين فاخرة، استقبال VIP في المطار، وحجوزات فندقية راقية لضمان تجربة سفر استثنائية لضيوفنا.",
    aboutBody: "نفخر بتقديم خدماتنا المخصصة للعائلات وكبار الزوار (VIP)، بدءاً من توفير أحدث السيارات العائلية والفاخرة، مروراً بخدمات المسار السريع في مطار القاهرة الدولي، وصولاً إلى حجز أرقى الفنادق والشقق الفندقية. هدفنا هو راحتك ورفاهيتك في كل خطوة.",
    contactTitle: "العنوان والأرقام",
    contactText: "اختر الرقم المناسب حسب الخدمة حتى يصل طلبك للفريق الصحيح مباشرة.",
    address: "العنوان",
    carNumber: "حجز السيارات",
    serviceNumber: "المسار السريع والفنادق",
    policies: "الشروط والأحكام",
    privacy: "سياسة الخصوصية",
    carsLabel: "سيارات",
    fastHotelsLabel: "المسار السريع وفنادق",
    bookingSection: {
      pill: "مصر — أرض الفراعنة 🇪🇬",
      title: "ابدأ الحجز",
      cta: "احجز",
      limoTitle: "الليموزين",
      limoSubtitle: "أسطول ليموزين فاخر بسائق",
            fastTrackTitle: "المسار السريع",
      fastTrackSubtitle: "مساعدة VIP في المطار",
      hotelsTitle: "الإقامات",
      hotelsSubtitle: "حجز فنادق وشقق فندقيه",
      flightsTitle: "الطيران",
      flightsSubtitle: "حجز رحلات طيران حصرية"
    },
    hero: {
      eyebrow: "باقات كبار الزوار (VIP) لضيوف مصر",
      title1: "استقبال فاخر من المطار،",
      title2: "وإقامة فندقية تليق بك",
      text: "رتب رحلتك بالكامل في خطوة واحدة عبر واتساب. بدءاً من المسار السريع (Fast Track) والسيارات الفاخرة، وحتى حجز أرقى الفنادق والشقق الفندقية في مصر. نعتني بكل التفاصيل لضمان راحتك.",
      cta: "احجز رحلتك الآن"
    },
    social: {
      title: "رافقنا في الرحلة",
      text: "إلهام للسفر، وكواليس رحلاتنا، وأجمل ما في مصر — انضم إلى مجتمعنا وكن جزءاً من رحلاتنا الاستثنائية."
    },
    contactPage: {
      title: "تواصل معنا",
      subtitle: "نحن هنا للإجابة على استفساراتك ومساعدتك لتلبية احتياجاتك لتجربة سفر مريحة وآمنة.",
      formTitle: "أرسل لنا رسالة",
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "رقم الجوال",
      phonePlaceholder: "ادخل رقم هاتفك",
      message: "رسالتك",
      messagePlaceholder: "كيف يمكننا مساعدتك؟",
      send: "إرسال الرسالة",
      hq: "مقر الشركة الرئيسي",
      emailLabel: "البريد الإلكتروني",
      followUs: "تابعنا على"
    },
    whyChooseUs: {
      eyebrow: "لماذا تختارنا؟",
      title: "لماذا ليمو مصر؟",
      f1Title: "احترافية عالية",
      f1Text: "نمتلك فريقاً من السائقين المدربين على أعلى مستوى، إلى جانب فريق دعم محترف جاهز لمساعدتك في أي وقت، لضمان تجربة تنقل آمنة ومريحة بكل ثقة.",
      f2Title: "خدمة 24/7",
      f2Text: "نحن متواجدون 24/7 لتلبية جميع احتياجاتك في أي وقت، سواء كانت رحلتك مخططة مسبقاً أو طارئة، لنكون دائماً الخيار الذي يمكنك الاعتماد عليه.",
      f3Title: "أسعار تنافسية",
      f3Text: "نقدم أسعاراً مدروسة تتناسب مع مختلف الفئات والميزانيات، مع الحفاظ على أعلى مستوى من الجودة والخدمة دون أي تكاليف خفية.",
      f4Title: "سيارات فاخرة",
      f4Text: "نوفر مجموعة متميزة من السيارات الفاخرة والمجهزة بأحدث وسائل الراحة، لتختار منها ما يناسب ذوقك واحتياجاتك وتستمتع برحلة استثنائية."
    },
    drivers: {
      eyebrow: "فريق العمل",
      title1: "سائقون محترفون",
      title2: "لرحلة آمنة ومريحة",
      text: "في ليمو مصر، ندرك أن السائق هو واجهة الشركة والمؤتمن على سلامتك. لذلك نختار فريقنا بعناية فائقة ونخضعهم لتدريبات دورية لضمان تقديم أعلى مستويات الأمان، الاحترافية، واللباقة طوال رحلتك.",
      f1Title: "رخص مهنية معتمدة",
      f1Sub: "قيادة آمنة وموثوقة",
      f2Title: "التزام تام بالمواعيد",
      f2Sub: "احترام كامل لوقتك",
      f3Title: "لباقة واحترافية",
      f3Sub: "تعامل راقٍ ومهذب",
      f4Title: "معرفة بالطرق",
      f4Sub: "اختيار أسرع المسارات",
      quote: "سلامتك وراحتك هي أولويتنا في كل خطوة من الرحلة"
    },
    brands: {
      eyebrow: "أسطولنا",
      title: "علامات تجارية نثق بها",
      text: "نوفر أحدث موديلات السيارات من أفضل العلامات التجارية العالمية لتجربة سفر لا تُنسى."
    }
  },
  en: {
    home: "Home",
    cars: "Cars",
    airports: "Airports",
    fastTrack: "Fast Track",
    hotels: "Hotels",
    hotelApartments: "Hotel Apartments",
    flights: "Flights",
    businessTravel: "Business Travel",
    about: "About",
    reviews: "Reviews",
    contact: "Contact",
    whatsapp: "WhatsApp",
    bookWhatsapp: "Book on WhatsApp",
    carBooking: "Limousine Booking",
    bookLimo: "Book Limo",
    bookFastTrack: "Book Fast Track",
    services: "Services",
    servicesTitle: "Everything visitors need from arrival to stay",
    servicesText: "Three clear services, each routed to the right WhatsApp number with a ready message.",
    fleet: "Fleet",
    fleetTitle: "Cars with clear prices from the start",
    fleetText: "Prices start from {price}, and admins can edit them later from the dashboard.",
    viewAllCars: "View All Cars",
    serviceCards: [
      ["Limousine", "Choose car, date, and passenger count.", "/cars"],
      ["Fast Track", "Airport meet-and-assist services.", "/fast-track"],
      ["Hotels", "Request a stay offer by city and budget.", "/stays"],
    ],
    stats: [["24/7", "Requests received all day"], ["3 steps", "Choose, fill details, then WhatsApp"], ["2 numbers", "Customers reach the right team"]],
    seats: "Up to {count} passengers",
    model: "Model {year}",
    available: "Available",
    unavailable: "Unavailable",
    availableModels: "Available models",
    bookThisCar: "Book this car",
    selectCar: "Choose the right car",
    selectCarText: "Each category shows capacity and price clearly, then opens a fast WhatsApp booking form.",
    fastTrackTitle: "Airport fast track services",
    fastTrackText: "Choose the right package and confirm directly through the services WhatsApp number.",
    airport: "{name} Airport",
    perPerson: "per person",
    hotelTitle: "Request a hotel offer by city",
    hotelText: "Send arrival, departure, and guest count, then confirm details on WhatsApp.",
    hotelBooking: "Hotel booking request",
    aboutTitle: "Limo Egypt Company",
    aboutText: "A transport and travel services company in Egypt focused on clear prices, fast booking confirmation, and a comfortable visitor experience.",
    aboutBody: "We serve individuals, families, and delegations through a varied fleet, airport fast track services, and hotel booking. Our goal is to help customers decide quickly with the right WhatsApp number for every service.",
    contactTitle: "Address and Numbers",
    contactText: "Choose the right number for your service so the correct team receives your request directly.",
    address: "Address",
    carNumber: "Car booking",
    serviceNumber: "Fast track and hotels",
    policies: "Terms and Conditions",
    privacy: "Privacy Policy",
    carsLabel: "Cars",
    fastHotelsLabel: "Fast Track and Hotels",
    bookingSection: {
      pill: "Egypt — Land of Pharaohs 🇪🇬",
      title: "Start Booking",
      cta: "Book",
      limoTitle: "Limousine",
      limoSubtitle: "Luxury limousine fleet with a driver",
            fastTrackTitle: "Fast Track",
      fastTrackSubtitle: "VIP airport assistance services",
      hotelsTitle: "Accommodations",
      hotelsSubtitle: "Book hotels and hotel apartments",
      flightsTitle: "Flights",
      flightsSubtitle: "Exclusive flight bookings"
    },
    hero: {
      eyebrow: "Easier transit... More comfort",
      title1: "Book your ride now and enjoy",
      title2: "comfort from the first moment",
      text: "Whether your trip is to/from the airport or you need a car for the day, we provide a comfortable and safe transportation experience with a modern fleet and professional drivers. Available 24/7, competitive prices, and a reliable experience.",
      cta: "Book your ride now"
    },
    social: {
      title: "Join us on the journey",
      text: "Travel inspiration, behind the scenes, and the best of Egypt — join our community and be part of our exceptional journeys."
    },
    contactPage: {
      title: "Contact Us",
      subtitle: "We are here to answer your inquiries and help meet your needs for a comfortable and safe travel experience.",
      formTitle: "Send us a message",
      name: "Name",
      email: "Email Address",
      phone: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      message: "Your Message",
      messagePlaceholder: "How can we help you?",
      send: "Send Message",
      hq: "Headquarters",
      emailLabel: "Email",
      followUs: "Follow Us"
    },
    whyChooseUs: {
      eyebrow: "Why Choose Us?",
      title: "Why Limo Egypt?",
      f1Title: "High Professionalism",
      f1Text: "We have a team of highly trained drivers and a professional support team ready to assist you at any time, ensuring a safe and comfortable ride with confidence.",
      f2Title: "24/7 Service",
      f2Text: "We are available 24/7 to meet all your needs at any time, whether your trip is planned in advance or urgent, to always be the choice you can rely on.",
      f3Title: "Competitive Prices",
      f3Text: "We offer carefully studied prices that suit different budgets, while maintaining the highest level of quality and service without any hidden costs.",
      f4Title: "Luxury Cars",
      f4Text: "We provide an outstanding selection of luxury cars equipped with the latest comfort amenities, for you to choose what suits your taste and enjoy an exceptional journey."
    },
    drivers: {
      eyebrow: "Our Team",
      title1: "Professional Drivers",
      title2: "for a safe and comfortable trip",
      text: "At Limo Egypt, we understand that the driver is the face of the company and entrusted with your safety. Therefore, we select our team with extreme care and subject them to regular training to ensure the highest levels of safety, professionalism, and courtesy throughout your trip.",
      f1Title: "Certified Professional Licenses",
      f1Sub: "Safe and reliable driving",
      f2Title: "Punctuality & Commitment",
      f2Sub: "Complete respect for your time",
      f3Title: "Courtesy & Professionalism",
      f3Sub: "Refined and polite interaction",
      f4Title: "Road Knowledge",
      f4Sub: "Choosing the fastest routes",
      quote: "Your safety and comfort is our top priority at every step of the journey"
    },
    brands: {
      eyebrow: "Our Fleet",
      title: "Brands We Trust",
      text: "We provide the latest car models from the best international brands for an unforgettable travel experience."
    }
  },
} as const;

export function getLocale(value?: string | string[]): Locale {
  return value === "en" ? "en" : "ar";
}

export function withLang(href: string, locale: Locale) {
  const cleanHref = href.startsWith("/") ? href : `/${href}`;
  if (cleanHref === "/") return `/${locale}`;
  return `/${locale}${cleanHref}`;
}

export function siteText(settings: SiteSettings, locale: Locale) {
  const translated = settings.translations?.[locale];
  return {
    brand: locale === "en" ? "Limo Egypt" : (translated?.brand ?? settings.heroTitle ?? "ليمو مصر"),
    address: translated?.address ?? settings.address,
    heroTitle: translated?.heroTitle ?? (locale === "en" ? "Limo Egypt" : settings.heroTitle),
    heroSubtitle: translated?.heroSubtitle ?? settings.heroSubtitle,
    heroBadge: translated?.heroBadge ?? ui[locale].bookWhatsapp,
    footerText: translated?.footerText ?? "",
    policies: translated?.policies ?? settings.policies,
    privacy: translated?.privacy ?? settings.privacy,
  };
}

export function localizeCar(car: Car, locale: Locale): Car {
  const trans = car.translations?.[locale];
  const localized = { ...car, ...trans };

  if (locale === "en") {
    if (!trans?.categoryName) {
      const catMap: Record<string, string> = {
        "سيارات صغيرة": "Economy Cars",
        "سيارات متوسطة": "Mid-size SUVs",
        "سيارات عائلية فاخرة": "Luxury Family Vans",
        "فان متوسط": "Medium Van",
        "باص كبير": "Large Bus",
        "سياره كيا": "Kia Car",
        "سيارة كيا": "Kia Car",
        "سيارات فاخرة": "Luxury Cars",
        "سيدان": "Sedan",
      };
      if (catMap[car.categoryName]) {
        localized.categoryName = catMap[car.categoryName];
      } else if (car.subtitle && /^[A-Za-z0-9\s/\\-_]+$/.test(car.subtitle)) {
        localized.categoryName = car.subtitle;
      }
    }

    if (!trans?.subtitle) {
      const subMap: Record<string, string> = {
        "سيدان اقتصادي": "Economy Sedan",
        "SUV / كروس أوفر": "SUV / Crossover",
        "Hyundai H1": "Hyundai H1",
        "Toyota Hiace": "Toyota Hiace",
        "Toyota Coaster": "Toyota Coaster",
      };
      if (subMap[car.subtitle]) {
        localized.subtitle = subMap[car.subtitle];
      }
    }

    if (!trans?.tag && car.tag) {
      const tagMap: Record<string, string> = {
        "الأكثر حجزًا": "Most Booked",
        "الأكثر حجزاً": "Most Booked",
        "الأكثر طلباً": "Most Popular",
        "مناسب للعائلات": "Family Friendly",
        "فاخرة": "Luxury",
        "للمجموعات": "For Groups",
        "للرحلات": "For Trips",
      };
      if (tagMap[car.tag]) {
        localized.tag = tagMap[car.tag];
      }
    }

    if (!trans?.notes && car.notes) {
      const notesMap: Record<string, string> = {
        "اختيار عملي وسريع للمشاوير داخل القاهرة والمطار.": "Practical and fast choice for trips within Cairo and airport.",
        "مساحة مريحة للحقائب والعائلات الصغيرة.": "Comfortable space for luggage and small families.",
        "راحة أعلى للمجموعات العائلية والتنقلات الطويلة.": "Higher comfort for family groups and long distance trips.",
        "مناسب للمجموعات والوفود مع حقائب متعددة.": "Suitable for groups and delegations with multiple luggage.",
        "اختيار عملي للرحلات والوفود الكبيرة.": "Practical choice for trips and large delegations.",
      };
      if (notesMap[car.notes]) {
        localized.notes = notesMap[car.notes];
      }
    }

    if (!trans?.models && car.models) {
      const modelMap: Record<string, string> = {
        "هيونداي النترا": "Hyundai Elantra",
        "تويوتا كورولا": "Toyota Corolla",
        "كيا جراند سيراتو": "Kia Grand Cerato",
        "ميتسوبيشي إكسباندر": "Mitsubishi Xpander",
        "جيتور": "Jetour",
        "جلوري": "Glory",
        "هيونداي اتش وان H1": "Hyundai H1",
        "تويوتا هاي إيس": "Toyota Hiace",
        "تويوتا كوستر": "Toyota Coaster",
      };
      localized.models = car.models.map(m => modelMap[m] || m);
    }
  }

  return localized;
}

export function localizePackage(item: FastTrackPackage, locale: Locale): FastTrackPackage {
  return { ...item, ...item.translations?.[locale] };
}

export function localizeHotel(item: HotelItem, locale: Locale): HotelItem {
  return { ...item, ...item.translations?.[locale] };
}

export function localizeFlight(item: FlightRoute, locale: Locale): FlightRoute {
  return { ...item, ...item.translations?.[locale] };
}

export function localizeApartment(item: ApartmentItem, locale: Locale): ApartmentItem {
  return { ...item, ...item.translations?.[locale] };
}
