export type ServiceType = "car" | "fast_track" | "hotel" | "flight" | "apartment";

export type AvailabilityStatus = "available" | "unavailable";

export type BookingStatus = "new" | "confirmed" | "cancelled" | "completed";

export type PriceUnit = "per_hour" | "per_trip" | "per_person" | "per_day";

export type AdminUserRole = "super_admin" | "sales";

export type Locale = "ar" | "en";

export type LocalizedText = {
  ar?: string;
  en?: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  published: boolean;
  sortOrder?: number;
  translations?: {
    ar?: {
      title?: string;
      excerpt?: string;
      content?: string;
      category?: string;
      date?: string;
      readTime?: string;
    };
    en?: {
      title?: string;
      excerpt?: string;
      content?: string;
      category?: string;
      date?: string;
      readTime?: string;
    };
  };
};

export type Car = {
  id: string;
  slug: string;
  categoryName: string;
  vehicleType?: string;
  subtitle: string;
  models: string[];
  year: string;
  seats: number;
  price: number;
  priceUnit: PriceUnit;
  images: string[];
  status: AvailabilityStatus;
  tag?: string;
  isMostBooked?: boolean;
  sortOrder: number;
  notes?: string;
  translations?: {
    ar?: Partial<Pick<Car, "categoryName" | "vehicleType" | "subtitle" | "models" | "tag" | "notes">>;
    en?: Partial<Pick<Car, "categoryName" | "vehicleType" | "subtitle" | "models" | "tag" | "notes">>;
  };
};

export type FastTrackPackage = {
  id: string;
  name: string;
  airport: string;
  price: number;
  currency: "EGP" | "USD";
  description: string;
  image?: string;
  status: AvailabilityStatus;
  sortOrder: number;
  tagLeft?: string;
  tagRight?: string;
  translations?: {
    ar?: Partial<Pick<FastTrackPackage, "name" | "airport" | "description" | "tagLeft" | "tagRight">>;
    en?: Partial<Pick<FastTrackPackage, "name" | "airport" | "description" | "tagLeft" | "tagRight">>;
  };
};

export type HotelItem = {
  id: string;
  name: string;
  city: string;
  rating: number;
  price: number;
  image: string;
  images?: string[];
  tag?: string;
  features: string[];
  description?: string;
  status: AvailabilityStatus;
  sortOrder: number;
  translations?: {
    ar?: {
      name?: string;
      city?: string;
      tag?: string;
      features?: string[];
      description?: string;
    };
    en?: {
      name?: string;
      city?: string;
      tag?: string;
      features?: string[];
      description?: string;
    };
  };
};

export type HotelOption = HotelItem;

export type FlightRoute = {
  id: string;
  fromCity: string;
  toCity: string;
  flightType: string;
  price: number;
  image: string;
  tag?: string;
  features: string[];
  status: AvailabilityStatus;
  sortOrder: number;
  translations?: {
    ar?: {
      fromCity?: string;
      toCity?: string;
      flightType?: string;
      tag?: string;
      features?: string[];
    };
    en?: {
      fromCity?: string;
      toCity?: string;
      flightType?: string;
      tag?: string;
      features?: string[];
    };
  };
};

export type ApartmentItem = {
  id: string;
  name: string;
  location: string;
  rooms: string;
  capacity: string;
  price: number;
  image: string;
  images?: string[];
  tag?: string;
  features: string[];
  description?: string;
  status: AvailabilityStatus;
  sortOrder: number;
  translations?: {
    ar?: {
      name?: string;
      location?: string;
      rooms?: string;
      capacity?: string;
      tag?: string;
      features?: string[];
      description?: string;
    };
    en?: {
      name?: string;
      location?: string;
      rooms?: string;
      capacity?: string;
      tag?: string;
      features?: string[];
      description?: string;
    };
  };
};

export type Booking = {
  id: string;
  type: ServiceType;
  customerName: string;
  phone: string;
  serviceRefId: string;
  serviceName: string;
  date: string;
  dateFrom?: string;  // تاريخ بداية الرحلة (للخدمة اليومية)
  dateTo?: string;    // تاريخ نهاية الرحلة (للخدمة اليومية)
  notes: string;
  passengers?: number;
  price?: number;
  totalPrice?: number; // السعر الإجمالي (عدد الأيام × السعر اليومي)
  isForOther?: boolean;
  otherPersonName?: string;
  otherPersonPhone?: string;
  otherPersonLocation?: string;
  status: BookingStatus;
  source: "whatsapp" | "web";
  createdAt: string;
};

export type SiteTranslation = {
  brand: string;
  address: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  footerText: string;
  policies: string;
  privacy: string;
};

export type SiteSettings = {
  whatsappCarNumber: string;
  whatsappServiceNumber: string;
  address: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImages?: string[];
  socialLinks: Record<string, string>;
  policies: string;
  privacy: string;
  usdRate?: number;
  eurRate?: number;
  sarRate?: number;
  qarRate?: number;
  kwdRate?: number;
  bhdRate?: number;
  translations?: Partial<Record<Locale, SiteTranslation>>;
};

export type ContactSettings = Pick<SiteSettings, "whatsappCarNumber" | "whatsappServiceNumber" | "address" | "socialLinks">;

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  source: "google" | "website";
  approved: boolean;
};
