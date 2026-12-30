# Technical SEO Audit Export â€” limo-egypt.com

Generated: 2026-12-29

Scope: local Next.js source tree at G:/mahmoud/LimoMasr plus live HTTP checks against https://www.limo-egypt.com. Secrets, API keys, tokens, and environment-variable values are excluded.

## 1. SITE STRUCTURE

### 1.1 App Router page inventory
| Route pattern | Source file | Rendering/source markers | H1/H2/H3 source scan |
|---|---|---|---|
| `/about` | `app/about/page.tsx` | server component; default | H2: {locale === "en" ? "Our Integrated Services" : "Ø®Ø¯Ù…Ø§ØªÙ†Ø§ Ø§Ù„Ù…ØªÙƒØ§Ù…Ù„Ø©"} \| H2: {locale === "en" ? "Why Choose Limo Egypt?" : "Ù„Ù…Ø§Ø°Ø§ ØªØ®ØªØ§Ø± Ù„ÙŠÙ…Ùˆ Ù…ØµØ±ØŸ"} \| H3: {locale === "en" ? "Limousine Services" : "Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù„ÙŠÙ…ÙˆØ²ÙŠÙ†"} \| H3: {locale === "en" ? "Airport Fast Track" : "Ù…Ø³Ø§Ø± Ø³Ø±ÙŠØ¹ (Fast Track)"} \| H3: {locale === "en" ? "Hotel Bookings" : "Ø­Ø¬ÙˆØ²Ø§Øª Ø§Ù„ÙÙ†Ø§Ø¯Ù‚"} \| H3: {locale === "en" ? "Hotel Apartments" : "Ø§Ù„Ø´Ù‚Ù‚ ÙˆØ§Ù„Ø£Ø¬Ù†Ø­Ø© Ø§Ù„ÙÙ†Ø¯Ù‚ÙŠØ©"} \| H3: {locale === "en" ? "Flight Bookings" : "Ø­Ø¬Ø² ØªØ°Ø§ÙƒØ± Ø§Ù„Ø·ÙŠØ±Ø§Ù†"} \| H3: {locale === "en" ? "Corporate & Conferences" : "Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„Ù…Ø¤ØªÙ…Ø±Ø§Øª"} |
| `/admin` | `app/admin/page.tsx` | server component; default | H1: Ø£Ù‡Ù„Ø§Ù‹ Ø¨Ùƒ ÙÙŠ Ù…Ø±ÙƒØ² Ø§Ù„ØªØ­ÙƒÙ… Ø§Ù„ØªÙ†ÙÙŠØ°ÙŠ \| H3: Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ù…Ø­ØªÙˆÙ‰ ÙˆØ§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ø³Ø±ÙŠØ¹Ø© |
| `/admin/articles` | `app/admin/articles/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/admin/bookings` | `app/admin/bookings/page.tsx` | CSR boundary; default | H1: Ø³Ø¬Ù„ Ø§Ù„Ø­Ø¬ÙˆØ²Ø§Øª Ø§Ù„ÙƒØ§Ù…Ù„ |
| `/admin/cars` | `app/admin/cars/page.tsx` | CSR boundary; default | H1: Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ø£Ø³Ø·ÙˆÙ„ 
             
              USD Base Currency ðŸ’µ \| H2: Ø¥Ø¶Ø§ÙØ© Ù…Ø¬Ù…ÙˆØ¹Ø© Ø³ÙŠØ§Ø±Ø§Øª Ø¯ÙØ¹Ø© ÙˆØ§Ø­Ø¯Ø© (ØªØ³Ø¹ÙŠØ± Ø¨Ø§Ù„Ø¯ÙˆÙ„Ø§Ø± $) \| H2: {modal === "add" ? "ØªØ³Ø¬ÙŠÙ„ Ø³ÙŠØ§Ø±Ø© Ø¬Ø¯ÙŠØ¯Ø©" : "ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø³ÙŠØ§Ø±Ø©"} \| H3: {car.categoryName}
                      {car.translations?.en?.categoryName && (
                         {car.translations.en.categoryName} 
                      )} \| H3: ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù \| H3: ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù Ø§Ù„Ø¬Ù…Ø§Ø¹ÙŠ |
| `/admin/customers` | `app/admin/customers/page.tsx` | server component; default | H1: Ø³Ø¬Ù„ Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡ Ø§Ù„ØªØ±Ø§ÙƒÙ…ÙŠ |
| `/admin/customers/:phone` | `app/admin/customers/[phone]/page.tsx` | server component; default | NOT FOUND in source (runtime data/translation may supply headings) |
| `/admin/fast-track` | `app/admin/fast-track/page.tsx` | CSR boundary; default | H1: Ø§Ù„Ù…Ø³Ø§Ø± Ø§Ù„Ø³Ø±ÙŠØ¹ (ÙØ§Ø³Øª ØªØ±Ø§Ùƒ) \| H2: {modal === "add" ? "Ø¥Ø¶Ø§ÙØ© Ø¨Ø§Ù‚Ø©" : "ØªØ¹Ø¯ÙŠÙ„ Ø§Ù„Ø¨Ø§Ù‚Ø©"} \| H3: ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù |
| `/admin/flights` | `app/admin/flights/page.tsx` | CSR boundary; default | H1: Ø¥Ø¯Ø§Ø±Ø© Ù…Ø³Ø§Ø±Ø§Øª ÙˆØªØ°Ø§ÙƒØ± Ø§Ù„Ø·ÙŠØ±Ø§Ù† \| H2: {modal === "add" ? "Ø¥Ø¶Ø§ÙØ© Ù…Ø³Ø§Ø± Ø·ÙŠØ±Ø§Ù† Ø¬Ø¯ÙŠØ¯" : "ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø±Ø­Ù„Ø© Ø§Ù„Ø·ÙŠØ±Ø§Ù†"} \| H3: {flight.fromCity} â‡„ {flight.toCity} \| H3: ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù |
| `/admin/hotel-apartments` | `app/admin/hotel-apartments/page.tsx` | CSR boundary; default | H1: Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ø´Ù‚Ù‚ ÙˆØ§Ù„Ø£Ø¬Ù†Ø­Ø© Ø§Ù„ÙÙ†Ø¯Ù‚ÙŠØ© \| H2: {modal === "add" ? "Ø¥Ø¶Ø§ÙØ© Ø´Ù‚Ø© ÙÙ†Ø¯Ù‚ÙŠØ© Ø¬Ø¯ÙŠØ¯Ø©" : "ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø´Ù‚Ø© Ø§Ù„ÙÙ†Ø¯Ù‚ÙŠØ©"} \| H3: {apt.name} \| H3: ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù |
| `/admin/hotels` | `app/admin/hotels/page.tsx` | CSR boundary; default | H1: Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„ÙÙ†Ø§Ø¯Ù‚ ÙˆØ§Ù„Ù…Ù†ØªØ¬Ø¹Ø§Øª Ø§Ù„ÙØ§Ø®Ø±Ø© \| H2: {modal === "add" ? "Ø¥Ø¶Ø§ÙØ© ÙÙ†Ø¯Ù‚ / Ù…Ù†ØªØ¬Ø¹ Ø¬Ø¯ÙŠØ¯" : "ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„ÙÙ†Ø¯Ù‚"} \| H3: {hotel.name} \| H3: ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù |
| `/admin/login` | `app/admin/login/page.tsx` | CSR boundary; default | H1: Ù„ÙŠÙ…Ùˆ Ù…ØµØ± \| H2: ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„ |
| `/admin/messages` | `app/admin/messages/page.tsx` | CSR boundary; default | H1: Ø±Ø³Ø§Ø¦Ù„ Ø§ØªØµÙ„ Ø¨Ù†Ø§ \| H2: Ø±Ø³Ø§Ù„Ø© Ù…Ù† {selectedMessage.name} \| H3: {msg.name} \| H3: ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù |
| `/admin/reviews` | `app/admin/reviews/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/admin/settings` | `app/admin/settings/page.tsx` | CSR boundary; default | H1: Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§Ù„Ø¹Ø§Ù…Ø© ÙˆØ§Ù„Ù…ÙŠØ¯ÙŠØ§ \| H2: {title} \| H3: ØªØ­ÙˆÙŠÙ„ ÙƒØ§ÙØ© ØµÙˆØ± Ø§Ù„Ù…ÙˆÙ‚Ø¹ ÙˆÙ‚Ø§Ø¹Ø¯Ø© Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø¥Ù„Ù‰ Cloudinary \| H3: ØµÙˆØ± Ù…Ø¹Ø±Ø¶ Ø§Ù„Ù‡ÙŠØ±Ùˆ |
| `/airports` | `app/airports/page.tsx` | server component; force-dynamic | H1: {en ? "Airport pickup and drop-off" : "Ø§Ù„Ù…Ø·Ø§Ø±Ø§Øª: Ø§Ù„Ø§Ø³ØªÙ‚Ø¨Ø§Ù„ ÙˆØ§Ù„ØªÙˆØµÙŠÙ„"} \| H2: {en ? "Choose your airport" : "Ø§Ø®ØªØ± Ø§Ù„Ù…Ø·Ø§Ø±"} \| H3: {airport.names[locale]}  ({airport.code}) |
| `/blog` | `app/blog/page.tsx` | server component; force-dynamic | H1: {isEn ? "Blog" : "Ø§Ù„Ù…Ø¯ÙˆÙ†Ø©"} \| H2: {isEn ? "Practical booking guides" : "Ø£Ø¯Ù„Ø© Ø¹Ù…Ù„ÙŠØ© Ù„Ø·Ù„Ø¨ Ø§Ù„Ø­Ø¬Ø²"} \| H2: {isEn
                    ? "Limousine Guide in Egypt"
                    : "Ø¯Ù„ÙŠÙ„ Ø§Ù„Ù„ÙŠÙ…ÙˆØ²ÙŠÙ† ÙÙŠ Ù…ØµØ±"} \| H3: {title} \| H3: {title} |
| `/blog/:slug` | `app/blog/[slug]/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/blog/booking-guides/:slug` | `app/blog/booking-guides/[slug]/page.tsx` | server component; default | H1: {text.title} \| H2: {section.heading} |
| `/borg-el-arab-airport-transfer` | `app/borg-el-arab-airport-transfer/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/business-travel` | `app/business-travel/page.tsx` | server component; force-dynamic | H1: {title} |
| `/cairo-airport-transfer` | `app/cairo-airport-transfer/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/car-with-driver` | `app/car-with-driver/page.tsx` | server component; force-dynamic | H1: {title} \| H2: {en ? "Prepare your trip details" : "Ø¬Ù‡Ù‘Ø² ØªÙØ§ØµÙŠÙ„ Ø±Ø­Ù„ØªÙƒ"} \| H2: {en ? "Questions before booking" : "Ø£Ø³Ø¦Ù„Ø© Ù‚Ø¨Ù„ Ø§Ù„Ø­Ø¬Ø²"} \| H3: {en ? "Can I request a car for more than one day?" : "Ù‡Ù„ ÙŠÙ…ÙƒÙ† Ø·Ù„Ø¨ Ø³ÙŠØ§Ø±Ø© Ù„Ø£ÙƒØ«Ø± Ù…Ù† ÙŠÙˆÙ…ØŸ"} \| H3: {en ? "What does the displayed car price include?" : "Ù…Ø§Ø°Ø§ ÙŠØ´Ù…Ù„ Ø³Ø¹Ø± Ø§Ù„Ø³ÙŠØ§Ø±Ø© Ø§Ù„Ù…Ø¹Ø±ÙˆØ¶ØŸ"} \| H3: {en ? "How do I arrange an airport transfer?" : "ÙƒÙŠÙ Ø£Ø·Ù„Ø¨ Ø§Ø³ØªÙ‚Ø¨Ø§Ù„Ù‹Ø§ Ø£Ùˆ ØªÙˆØµÙŠÙ„Ù‹Ø§ Ù„Ù„Ù…Ø·Ø§Ø±ØŸ"} |
| `/cars` | `app/cars/page.tsx` | server component; force-dynamic | H1: {locale === "en" ? "Car & Limousine Booking in Egypt" : "Ø­Ø¬Ø² Ø³ÙŠØ§Ø±Ø§Øª ÙˆÙ„ÙŠÙ…ÙˆØ²ÙŠÙ† ÙÙŠ Ù…ØµØ±"} |
| `/cars/:slug` | `app/cars/[slug]/page.tsx` | server component; force-dynamic | H1: {car.categoryName} \| H2: \|  {locale === "en" ? "Car Specifications" : "Ù…ÙˆØ§ØµÙØ§Øª Ø§Ù„Ø³ÙŠØ§Ø±Ø©"} \| H3: {locale === "en" ? "Available Models in this Category" : "Ø§Ù„Ù…ÙˆØ¯ÙŠÙ„Ø§Øª Ø§Ù„Ù…ØªÙˆÙØ±Ø© ÙÙŠ Ù‡Ø°Ù‡ Ø§Ù„ÙØ¦Ø©"} \| H3: {locale === "en" ? "Additional Notes" : "Ù…Ù„Ø§Ø­Ø¸Ø§Øª Ø¥Ø¶Ø§ÙÙŠØ©"} \| H3: {locale === "en" ? "Currently Unavailable for Booking" : "ØºÙŠØ± Ù…ØªØ§Ø­Ø© Ù„Ù„Ø­Ø¬Ø² Ø­Ø§Ù„ÙŠØ§Ù‹"} |
| `/contact` | `app/contact/page.tsx` | server component; default | H1: {t.contactPage.title} |
| `/fast-track` | `app/fast-track/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/flights` | `app/flights/page.tsx` | server component; force-dynamic | H2: {locale === "en" ? (
                    <>Book Your Next Journey with  Limo Egypt  
                  ) : (
                    <>Ø§Ø­Ø¬Ø² Ø±Ø­Ù„ØªÙƒ Ø§Ù„Ù‚Ø§Ø¯Ù…Ø© Ù…Ø¹  Ù„ÙŠÙ…Ùˆ Ù…ØµØ±  
                  )} |
| `/hotel-apartments` | `app/hotel-apartments/page.tsx` | server component; default | H2: {locale === "en" ? (
                    <>Premium Hotel Apartments in  Prestigious Areas  
                  ) : (
                    <>Ø´Ù‚Ù‚ ÙÙ†Ø¯Ù‚ÙŠØ© Ù…ØªÙ…ÙŠØ²Ø© ÙÙŠ  Ø£Ø±Ù‚Ù‰ Ø§Ù„Ø£Ù…Ø§ÙƒÙ†  
                  )} |
| `/hotels` | `app/hotels/page.tsx` | server component; default | H2: {locale === "en" ? (
                    <>Hotel Bookings  Across Egypt  
                  ) : (
                    <>Ø­Ø¬ÙˆØ²Ø§Øª ÙÙ†Ø¯Ù‚ÙŠØ© ÙÙŠ  Ø¬Ù…ÙŠØ¹ Ø£Ù†Ø­Ø§Ø¡ Ù…ØµØ±  
                  )} |
| `/hurghada-airport-transfer` | `app/hurghada-airport-transfer/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/login` | `app/login/page.tsx` | CSR boundary; default | H1: {t.title} \| H2: {t.welcomeTitle1}  
             {t.welcomeTitle2} |
| `/my-bookings` | `app/my-bookings/page.tsx` | server component; default | NOT FOUND in source (runtime data/translation may supply headings) |
| `/` | `app/page.tsx` | server component; force-dynamic | H1: {locale === "en" ? "Hotel, Limousine & Travel Services in Egypt" : "Ø­Ø¬Ø² ÙÙ†Ø§Ø¯Ù‚ ÙˆÙ„ÙŠÙ…ÙˆØ²ÙŠÙ† ÙˆØ®Ø¯Ù…Ø§Øª Ø³ÙØ± ÙÙŠ Ù…ØµØ±"} \| H2: {t.whyChooseUs.title} \| H2: {t.drivers.title1}   {t.drivers.title2} \| H2: {t.brands.title} \| H3: {feature.title} \| H3: {t.drivers.f1Title} \| H3: {t.drivers.f2Title} \| H3: {t.drivers.f3Title} \| H3: {t.drivers.f4Title} |
| `/policies` | `app/policies/page.tsx` | server component; default | H1: {isEn ? "Terms & Conditions" : "Ø§Ù„Ø´Ø±ÙˆØ· ÙˆØ§Ù„Ø£Ø­ÙƒØ§Ù…"} \| H2: {sec.title} \| H3: {isEn ? "Additional Notes:" : "Ù…Ù„Ø§Ø­Ø¸Ø§Øª Ø¥Ø¶Ø§ÙÙŠØ©:"} |
| `/privacy` | `app/privacy/page.tsx` | server component; default | H1: {isEn ? "Privacy Policy" : "Ø³ÙŠØ§Ø³Ø© Ø§Ù„Ø®ØµÙˆØµÙŠØ©"} \| H2: {sec.title} \| H3: {isEn ? "Additional Privacy Disclosures:" : "Ø¥ÙØµØ§Ø­Ø§Øª Ø¥Ø¶Ø§ÙÙŠØ©:"} |
| `/private-tours` | `app/private-tours/page.tsx` | server component; force-dynamic | H1: {title} \| H2: {en ? "Destinations for your enquiry" : "ÙˆØ¬Ù‡Ø§Øª Ù„Ù„Ø§Ø³ØªÙØ³Ø§Ø± Ø¹Ù† Ø±Ø­Ù„ØªÙƒ"} |
| `/register` | `app/register/page.tsx` | CSR boundary; default | H1: {t.title} \| H2: {t.welcomeTitle1}  
             {t.welcomeTitle2} |
| `/reviews` | `app/reviews/page.tsx` | server component; default | H1: {isEnglish ? "Limo Egypt customer reviews" : "ØªÙ‚ÙŠÙŠÙ…Ø§Øª Ø¹Ù…Ù„Ø§Ø¡ Ù„ÙŠÙ…Ùˆ Ù…ØµØ±"} |
| `/sharm-airport-transfer` | `app/sharm-airport-transfer/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/sphinx-airport-transfer` | `app/sphinx-airport-transfer/page.tsx` | server component; force-dynamic | NOT FOUND in source (runtime data/translation may supply headings) |
| `/stays` | `app/stays/page.tsx` | server component; force-dynamic | H2: {locale === "en" ? (
                        <>Hotel Bookings  Across Egypt  
                      ) : (
                        <>Ø­Ø¬ÙˆØ²Ø§Øª ÙÙ†Ø¯Ù‚ÙŠØ© ÙÙŠ  Ø¬Ù…ÙŠØ¹ Ø£Ù†Ø­Ø§Ø¡ Ù…ØµØ±  
                      )} \| H2: {locale === "en" ? (
                        <>Premium Hotel Apartments in  Prestigious Areas  
                      ) : (
                        <>Ø´Ù‚Ù‚ ÙÙ†Ø¯Ù‚ÙŠØ© Ù…ØªÙ…ÙŠØ²Ø© ÙÙŠ  Ø£Ø±Ù‚Ù‰ Ø§Ù„Ø£Ù…Ø§ÙƒÙ†  
                      )} |

Locale note: no physical `app/ar` or `app/en` directories were found. `/ar/...` and `/en/...` are virtual public URLs rewritten by `proxy.ts` to the unprefixed App Router path with `__locale` and request headers. Every public route above is therefore exposed in Arabic and English unless the page/article logic suppresses English.

### 1.2 API and special route files
- `app/admin/layout.tsx`
- `app/admin/loading.tsx`
- `app/admin/login/layout.tsx`
- `app/api/admin/articles/[id]/route.ts`
- `app/api/admin/articles/reorder/route.ts`
- `app/api/admin/articles/route.ts`
- `app/api/admin/articles/seed/route.ts`
- `app/api/admin/auth/change-password/route.ts`
- `app/api/admin/auth/route.ts`
- `app/api/admin/bookings/stream/route.ts`
- `app/api/admin/cars/[id]/route.ts`
- `app/api/admin/cars/route.ts`
- `app/api/admin/clean-unsplash/route.ts`
- `app/api/admin/clear-all-cars/route.ts`
- `app/api/admin/cloudinary/list/route.ts`
- `app/api/admin/cloudinary/migrate/route.ts`
- `app/api/admin/debug-db/route.ts`
- `app/api/admin/delete-middleware/route.ts`
- `app/api/admin/fast-track/[id]/route.ts`
- `app/api/admin/fast-track/route.ts`
- `app/api/admin/fix-all-collections/route.ts`
- `app/api/admin/flights/[id]/route.ts`
- `app/api/admin/flights/route.ts`
- `app/api/admin/force-atlas-sync/route.ts`
- `app/api/admin/hotel-apartments/[id]/route.ts`
- `app/api/admin/hotel-apartments/route.ts`
- `app/api/admin/hotels/[id]/route.ts`
- `app/api/admin/hotels/route.ts`
- `app/api/admin/inspect-dbs/route.ts`
- `app/api/admin/list-cloudinary-images/route.ts`
- `app/api/admin/master-cloudinary-sync/route.ts`
- `app/api/admin/messages/route.ts`
- `app/api/admin/replace-limo/route.ts`
- `app/api/admin/restore-all/route.ts`
- `app/api/admin/restore-cars/route.ts`
- `app/api/admin/reviews/[id]/route.ts`
- `app/api/admin/seed-get/route.ts`
- `app/api/admin/settings/route.ts`
- `app/api/admin/upload-flights-cloudinary/route.ts`
- `app/api/admin/upload-hotels-cloudinary/route.ts`
- `app/api/admin/upload/route.ts`
- `app/api/bookings/route.ts`
- `app/api/contact/route.ts`
- `app/api/customer/bookings/route.ts`
- `app/api/customer/login/route.ts`
- `app/api/customer/logout/route.ts`
- `app/api/customer/me/route.ts`
- `app/api/customer/register/route.ts`
- `app/api/log/route.ts`
- `app/api/migrate-db/route.ts`
- `app/api/reviews/route.ts`
- `app/api/upload/route.ts`
- `app/layout.tsx`
- `app/llms.txt/route.ts`
- `app/login/layout.tsx`
- `app/my-bookings/layout.tsx`
- `app/register/layout.tsx`

### 1.3 Catalogue IDs/slugs from checked-in fallback data

**cars (8 records in `data/cars.json`):**
- id=`car-1789472713681-0`; slug=`Ø´ÙŠØ±ÙŠ-Ø£Ø±ÙŠØ²Ùˆ-5`; URL=https://www.limo-egypt.com/ar/cars/%D8%B4%D9%8A%D8%B1%D9%8A-%D8%A3%D8%B1%D9%8A%D8%B2%D9%88-5
- id=`car-1789409205819-1`; slug=`Ù…ÙŠØªØ³ÙˆØ¨ÙŠØ´ÙŠ-Ø¥ÙƒØ³Ø¨Ø§Ù†Ø¯Ø±`; URL=https://www.limo-egypt.com/ar/cars/%D9%85%D9%8A%D8%AA%D8%B3%D9%88%D8%A8%D9%8A%D8%B4%D9%8A-%D8%A5%D9%83%D8%B3%D8%A8%D8%A7%D9%86%D8%AF%D8%B1
- id=`car-1789409205819-0`; slug=`Ù‡ÙŠÙˆÙ†Ø¯Ø§ÙŠ-Ø¥Ù„Ù†ØªØ±Ø§`; URL=https://www.limo-egypt.com/ar/cars/%D9%87%D9%8A%D9%88%D9%86%D8%AF%D8%A7%D9%8A-%D8%A5%D9%84%D9%86%D8%AA%D8%B1%D8%A7
- id=`car-1789471435281-1`; slug=`Ø´ÙŠØ±ÙŠ-ØªÙŠØ¬Ùˆ-8-Ø¨Ø±Ùˆ`; URL=https://www.limo-egypt.com/ar/cars/%D8%B4%D9%8A%D8%B1%D9%8A-%D8%AA%D9%8A%D8%AC%D9%88-8-%D8%A8%D8%B1%D9%88
- id=`car-1789471435281-0`; slug=`ÙƒÙŠØ§-Ø³ÙŠØ±Ø§ØªÙˆ`; URL=https://www.limo-egypt.com/ar/cars/%D9%83%D9%8A%D8%A7-%D8%B3%D9%8A%D8%B1%D8%A7%D8%AA%D9%88
- id=`car-1789471435281-2`; slug=`ØªÙˆÙŠÙˆØªØ§-ÙƒÙˆØ±ÙˆÙ„Ø§`; URL=https://www.limo-egypt.com/ar/cars/%D8%AA%D9%88%D9%8A%D9%88%D8%AA%D8%A7-%D9%83%D9%88%D8%B1%D9%88%D9%84%D8%A7
- id=`car-1789473050598-0`; slug=`Ù…Ø±Ø³ÙŠØ¯Ø³-Ø¨Ù†Ø²-Ø¥ÙŠ-ÙƒÙ„Ø§Ø³`; URL=https://www.limo-egypt.com/ar/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%A5%D9%8A-%D9%83%D9%84%D8%A7%D8%B3
- id=`car-1789473050598-1`; slug=`Ù…Ø±Ø³ÙŠØ¯Ø³-Ø¬ÙŠ-ÙƒÙ„Ø§Ø³`; URL=https://www.limo-egypt.com/ar/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%AC%D9%8A-%D9%83%D9%84%D8%A7%D8%B3

**hotels (5 records in `data/hotels.json`):**
- id=`hotel-alex-coast`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`hotel-gouna-hurghada`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`hotel-sharm-resort`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`hotel-cairo-nile`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`hotel-luxor-aswan`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)

**hotel apartments (4 records in `data/hotel-apartments.json`):**
- id=`apt-tagamoa`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`apt-zamalek-nile`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`apt-sheikh-zayed`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`apt-nasr-city`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)

**flights (5 records in `data/flights.json`):**
- id=`flight-cairo-riyadh`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`flight-cairo-dubai`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`flight-cairo-jeddah`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`flight-cairo-istanbul`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`flight-cairo-domestic`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)

**airport/fast-track packages (3 records in `data/fast-track.json`):**
- id=`vip-fast-track`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`golf-fast-track`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)
- id=`standard-fast-track`; slug=`NOT FOUND`; URL=NOT FOUND (no dedicated slug route in App Router)

**Articles:** `data/articles.json` was not parseable by the local JSON parser (invalid control/newline content was detected); live article slugs are DB-backed by `app/sitemap.ts`. The checked-in source contains `app/blog/[slug]` and `app/blog/booking-guides/[slug]`.


### 1.4 Live sitemap URL inventory (HTTP snapshot 2026-12-29)

The live sitemap returned 100 <loc> entries. Exact URLs:

- https://www.limo-egypt.com/ar/blog/booking-guides/cairo-family-travel
- https://www.limo-egypt.com/en/blog/booking-guides/cairo-family-travel
- https://www.limo-egypt.com/ar/blog/booking-guides/egypt-seven-day-itinerary
- https://www.limo-egypt.com/en/blog/booking-guides/egypt-seven-day-itinerary
- https://www.limo-egypt.com/ar/hurghada-airport-transfer
- https://www.limo-egypt.com/en/hurghada-airport-transfer
- https://www.limo-egypt.com/ar/sharm-airport-transfer
- https://www.limo-egypt.com/en/sharm-airport-transfer
- https://www.limo-egypt.com/ar/borg-el-arab-airport-transfer
- https://www.limo-egypt.com/en/borg-el-arab-airport-transfer
- https://www.limo-egypt.com/ar/private-tours
- https://www.limo-egypt.com/en/private-tours
- https://www.limo-egypt.com/ar/blog/booking-guides/airport-fast-track
- https://www.limo-egypt.com/en/blog/booking-guides/airport-fast-track
- https://www.limo-egypt.com/ar/blog/booking-guides/flight-quote
- https://www.limo-egypt.com/en/blog/booking-guides/flight-quote
- https://www.limo-egypt.com/ar/blog/booking-guides/serviced-apartment
- https://www.limo-egypt.com/en/blog/booking-guides/serviced-apartment
- https://www.limo-egypt.com/ar/blog/booking-guides/cairo-airport-transfer
- https://www.limo-egypt.com/en/blog/booking-guides/cairo-airport-transfer
- https://www.limo-egypt.com/ar/blog/booking-guides/car-with-driver
- https://www.limo-egypt.com/en/blog/booking-guides/car-with-driver
- https://www.limo-egypt.com/ar/blog/booking-guides/hotel-apartment-quotes
- https://www.limo-egypt.com/en/blog/booking-guides/hotel-apartment-quotes
- https://www.limo-egypt.com/ar/car-with-driver
- https://www.limo-egypt.com/en/car-with-driver
- https://www.limo-egypt.com/ar/airports
- https://www.limo-egypt.com/en/airports
- https://www.limo-egypt.com/ar/stays
- https://www.limo-egypt.com/en/stays
- https://www.limo-egypt.com/ar/privacy
- https://www.limo-egypt.com/en/privacy
- https://www.limo-egypt.com/ar/policies
- https://www.limo-egypt.com/en/policies
- https://www.limo-egypt.com/ar/reviews
- https://www.limo-egypt.com/en/reviews
- https://www.limo-egypt.com/ar/cairo-airport-transfer
- https://www.limo-egypt.com/en/cairo-airport-transfer
- https://www.limo-egypt.com/ar/sphinx-airport-transfer
- https://www.limo-egypt.com/en/sphinx-airport-transfer
- https://www.limo-egypt.com/ar
- https://www.limo-egypt.com/en
- https://www.limo-egypt.com/ar/cars
- https://www.limo-egypt.com/en/cars
- https://www.limo-egypt.com/ar/hotels
- https://www.limo-egypt.com/en/hotels
- https://www.limo-egypt.com/ar/hotel-apartments
- https://www.limo-egypt.com/en/hotel-apartments
- https://www.limo-egypt.com/ar/fast-track
- https://www.limo-egypt.com/en/fast-track
- https://www.limo-egypt.com/ar/flights
- https://www.limo-egypt.com/en/flights
- https://www.limo-egypt.com/ar/about
- https://www.limo-egypt.com/en/about
- https://www.limo-egypt.com/ar/contact
- https://www.limo-egypt.com/en/contact
- https://www.limo-egypt.com/ar/business-travel
- https://www.limo-egypt.com/en/business-travel
- https://www.limo-egypt.com/ar/blog
- https://www.limo-egypt.com/en/blog
- https://www.limo-egypt.com/ar/cars/%D9%87%D9%8A%D9%88%D9%86%D8%AF%D8%A7%D9%8A-%D8%A5%D9%84%D9%86%D8%AA%D8%B1%D8%A7
- https://www.limo-egypt.com/en/cars/%D9%87%D9%8A%D9%88%D9%86%D8%AF%D8%A7%D9%8A-%D8%A5%D9%84%D9%86%D8%AA%D8%B1%D8%A7
- https://www.limo-egypt.com/ar/cars/%D9%85%D9%8A%D8%AA%D8%B3%D9%88%D8%A8%D9%8A%D8%B4%D9%8A-%D8%A5%D9%83%D8%B3%D8%A8%D8%A7%D9%86%D8%AF%D8%B1
- https://www.limo-egypt.com/en/cars/%D9%85%D9%8A%D8%AA%D8%B3%D9%88%D8%A8%D9%8A%D8%B4%D9%8A-%D8%A5%D9%83%D8%B3%D8%A8%D8%A7%D9%86%D8%AF%D8%B1
- https://www.limo-egypt.com/ar/cars/%D9%83%D9%8A%D8%A7-%D8%B3%D9%8A%D8%B1%D8%A7%D8%AA%D9%88
- https://www.limo-egypt.com/en/cars/%D9%83%D9%8A%D8%A7-%D8%B3%D9%8A%D8%B1%D8%A7%D8%AA%D9%88
- https://www.limo-egypt.com/ar/cars/%D8%B4%D9%8A%D8%B1%D9%8A-%D8%AA%D9%8A%D8%AC%D9%88-8-%D8%A8%D8%B1%D9%88
- https://www.limo-egypt.com/en/cars/%D8%B4%D9%8A%D8%B1%D9%8A-%D8%AA%D9%8A%D8%AC%D9%88-8-%D8%A8%D8%B1%D9%88
- https://www.limo-egypt.com/ar/cars/%D8%AA%D9%88%D9%8A%D9%88%D8%AA%D8%A7-%D9%83%D9%88%D8%B1%D9%88%D9%84%D8%A7
- https://www.limo-egypt.com/en/cars/%D8%AA%D9%88%D9%8A%D9%88%D8%AA%D8%A7-%D9%83%D9%88%D8%B1%D9%88%D9%84%D8%A7
- https://www.limo-egypt.com/ar/cars/%D8%B4%D9%8A%D8%B1%D9%8A-%D8%A3%D8%B1%D9%8A%D8%B2%D9%88-5
- https://www.limo-egypt.com/en/cars/%D8%B4%D9%8A%D8%B1%D9%8A-%D8%A3%D8%B1%D9%8A%D8%B2%D9%88-5
- https://www.limo-egypt.com/ar/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%A5%D9%8A-%D9%83%D9%84%D8%A7%D8%B3
- https://www.limo-egypt.com/en/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%A5%D9%8A-%D9%83%D9%84%D8%A7%D8%B3
- https://www.limo-egypt.com/ar/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%AC%D9%8A-%D9%83%D9%84%D8%A7%D8%B3
- https://www.limo-egypt.com/en/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%AC%D9%8A-%D9%83%D9%84%D8%A7%D8%B3
- https://www.limo-egypt.com/ar/cars/%D9%87%D9%8A%D9%88%D9%86%D8%AF%D8%A7%D9%8A-%D8%A5%D8%AA%D8%B4-1
- https://www.limo-egypt.com/en/cars/%D9%87%D9%8A%D9%88%D9%86%D8%AF%D8%A7%D9%8A-%D8%A5%D8%AA%D8%B4-1
- https://www.limo-egypt.com/ar/cars/%D8%AA%D9%88%D9%8A%D9%88%D8%AA%D8%A7-%D9%87%D8%A7%D9%8A-%D8%A7%D8%B3
- https://www.limo-egypt.com/en/cars/%D8%AA%D9%88%D9%8A%D9%88%D8%AA%D8%A7-%D9%87%D8%A7%D9%8A-%D8%A7%D8%B3
- https://www.limo-egypt.com/ar/cars/%D8%AA%D9%88%D9%8A%D9%88%D8%AA%D8%A7-%D9%83%D9%88%D8%B3%D8%AA%D8%B1
- https://www.limo-egypt.com/en/cars/%D8%AA%D9%88%D9%8A%D9%88%D8%AA%D8%A7-%D9%83%D9%88%D8%B3%D8%AA%D8%B1
- https://www.limo-egypt.com/ar/cars/%D8%A7%D8%AA%D9%88%D8%A8%D9%8A%D8%B3-%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%AA%D9%88%D8%B1%D9%8A%D8%B2%D9%85%D9%88
- https://www.limo-egypt.com/en/cars/%D8%A7%D8%AA%D9%88%D8%A8%D9%8A%D8%B3-%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%AA%D9%88%D8%B1%D9%8A%D8%B2%D9%85%D9%88
- https://www.limo-egypt.com/ar/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%A5%D8%B3-500
- https://www.limo-egypt.com/en/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%A5%D8%B3-500
- https://www.limo-egypt.com/ar/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%A5%D9%8A-200
- https://www.limo-egypt.com/en/cars/%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3-%D8%A8%D9%86%D8%B2-%D8%A5%D9%8A-200
- https://www.limo-egypt.com/ar/blog/cairo-giza-best-places
- https://www.limo-egypt.com/en/blog/cairo-giza-best-places
- https://www.limo-egypt.com/ar/blog/alexandria-best-places
- https://www.limo-egypt.com/en/blog/alexandria-best-places
- https://www.limo-egypt.com/ar/blog/guide-sharm-hurghada
- https://www.limo-egypt.com/en/blog/guide-sharm-hurghada
- https://www.limo-egypt.com/ar/blog/guide-fayoum
- https://www.limo-egypt.com/en/blog/guide-fayoum
- https://www.limo-egypt.com/ar/blog/guide-oases
- https://www.limo-egypt.com/en/blog/guide-oases
- https://www.limo-egypt.com/ar/blog/guide-luxor-aswan
- https://www.limo-egypt.com/en/blog/guide-luxor-aswan
## 2. ROUTING, LANGUAGE AND REDIRECTS

### 2.1 `next.config.ts` (actual config file; `next.config.js/mjs` NOT FOUND)
```ts
// Force dev server config reload
import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: [REDACTED ENV-BASED ANALYZER TOGGLE],
  openAnalyzer: false,
});

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
    agentUpgrade: "security",
  },
  outputFileTracingIncludes: {
    "/**": ["./data/**/*"],
  },
  images: {
    qualities: [50, 60, 70, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default withBundleAnalyzer(nextConfig);
```

### 2.2 Routing proxy (no `middleware.ts`; `proxy.ts` is used)
```ts
import { verifySession } from "@/lib/session-signing";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;




  // 1. Let internal, API, and static files pass through directly
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {

    return NextResponse.next();
  }

  // Normalize path for admin check
  let normalizedPath = pathname;
  const hasEnPrefix = (pathname === "/en" || pathname.startsWith("/en/"));
  const hasArPrefix = (pathname === "/ar" || pathname.startsWith("/ar/"));

  if (hasEnPrefix || hasArPrefix) {
    normalizedPath = pathname.substring(3);
    if (normalizedPath === "") normalizedPath = "/";
  }

  // 2. Protect Admin dashboard
  if (normalizedPath.startsWith("/admin")) {
    if (normalizedPath === "/admin/login") {

    } else {
      const token = req.cookies.get("admin-token")?.value;
      if (verifySession("admin", token) !== "admin") {

        const locale = hasEnPrefix ? "en" : "ar";
        const loginUrl = new URL(`/${locale}/admin/login`, req.url);
        return NextResponse.redirect(loginUrl);
      }

    }
  }

  // 3. Detect and handle path-prefixed locale routing (/en/... or /ar/...)

  if (hasEnPrefix || hasArPrefix || pathname === "/") {
    const locale = hasEnPrefix
      ? "en"
      : hasArPrefix
        ? "ar"
        : req.cookies.get("NEXT_LOCALE")?.value === "en" ? "en" : "ar";
    const restOfPath = hasEnPrefix || hasArPrefix ? pathname.substring(3) || "/" : "/";

    // Rewrite internally to the page without language prefix
    const rewriteUrl = new URL(`${restOfPath}${search}`, req.url);
    rewriteUrl.searchParams.set("__locale", locale);

    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-locale-rewritten", "true");
    requestHeaders.set("x-site-locale", locale);
    requestHeaders.set("x-site-path", restOfPath);


    const response = NextResponse.rewrite(rewriteUrl, {
      request: {
        headers: requestHeaders,
      },
    });

    // Persist language cookie
    response.cookies.set("NEXT_LOCALE", locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return response;
  }

  // 4. Default: No prefix. Redirect to the stored locale, or default to Arabic
  const storedLocale = req.cookies.get("NEXT_LOCALE")?.value || "ar";
  const locale = storedLocale === "en" ? "en" : "ar";

  const redirectUrl = new URL(`/${locale}${pathname === "/" ? "" : pathname}${search}`, req.url);

  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    // Apply middleware to all pages except api, _next/static, _next/image, favicon.ico and specific asset file types
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
```

### 2.3 Locale generation and switcher
- `proxy.ts` recognizes `/en` and `/ar`, strips the first three characters, rewrites internally, sets `__locale`, `x-site-locale`, `x-site-path`, and persists `NEXT_LOCALE` cookie. Bare non-prefixed page URLs redirect to the stored locale or Arabic.
- `lib/i18n.ts` `withLang(href, locale)` prepends `/${locale}`; `/` becomes `/${locale}`.
- `app/layout.tsx` reads `x-site-locale`/cookie and sets `<html lang>` and `dir` (`rtl` for Arabic, `ltr` for English).

### 2.4 Internal source references to unprefixed paths
- `/airports` in `app\airports\page.tsx`
- `/hotels` in `app\blog\booking-guides\[slug]\page.tsx`
- `/flights` in `app\blog\booking-guides\[slug]\page.tsx`
- `/fast-track` in `app\blog\booking-guides\[slug]\page.tsx`
- `/hotel-apartments` in `app\blog\booking-guides\[slug]\page.tsx`
- `/business-travel` in `app\business-travel\page.tsx`
- `/cars` in `app\car-with-driver\page.tsx`
- `/cars` in `app\cars\page.tsx`
- `/cars` in `app\cars\[slug]\page.tsx`
- `/fast-track` in `app\fast-track\page.tsx`
- `/flights` in `app\flights\page.tsx`
- `/hotel-apartments` in `app\hotel-apartments\page.tsx`
- `/hotels` in `app\hotels\page.tsx`
- `/cars` in `app\page.tsx`
- `/flights` in `app\page.tsx`
- `/fast-track` in `app\page.tsx`
- `/stays` in `app\page.tsx`
- `/hotels` in `app\private-tours\page.tsx`
- `/reviews` in `app\reviews\page.tsx`
- `/stays` in `app\stays\page.tsx`
- `/cars` in `components\AirportTransferPage.tsx`
- `/hotels` in `components\AirportTransferPage.tsx`
- `/hotel-apartments` in `components\AirportTransferPage.tsx`
- `/airports` in `components\AirportTransferPage.tsx`
- `/hotel-apartments` in `components\ApartmentsCarousel.tsx`
- `/cars` in `components\ArticleServiceLinks.tsx`
- `/hotels` in `components\ArticleServiceLinks.tsx`
- `/hotel-apartments` in `components\ArticleServiceLinks.tsx`
- `/cars` in `components\CarCarousel.tsx`
- `/fast-track` in `components\FastTrackCarousel.tsx`
- `/flights` in `components\FlightCarousel.tsx`
- `/hotels` in `components\HotelsCarousel.tsx`
- `/cars` in `components\PublicLayout.tsx`
- `/hotels` in `components\PublicLayout.tsx`
- `/flights` in `components\PublicLayout.tsx`
- `/fast-track` in `components\PublicLayout.tsx`
- `/hotel-apartments` in `components\PublicLayout.tsx`
- `/reviews` in `components\PublicLayout.tsx`
- `/airports` in `components\PublicLayout.tsx`
- `/business-travel` in `components\PublicLayout.tsx`
- `/cars` in `components\ServiceBookingGuide.tsx`
- `/hotels` in `components\ServiceBookingGuide.tsx`
- `/flights` in `components\ServiceBookingGuide.tsx`
- `/fast-track` in `components\ServiceBookingGuide.tsx`
- `/hotel-apartments` in `components\ServiceBookingGuide.tsx`

### 2.5 Requested `/ar/stays`, `/ar/airports`, `/ar/business-travel` checks
- `/ar/stays`: exists via `app/stays/page.tsx` + proxy rewrite.
- `/ar/airports`: exists via `app/airports/page.tsx` + proxy rewrite.
- `/ar/business-travel`: exists via `app/business-travel/page.tsx` + proxy rewrite.

## 3. METADATA

### 3.1 Metadata architecture
- Root defaults are in `app/layout.tsx`: `metadataBase`, verification, title, description, icons, and manifest. The Google verification value is environment-backed and intentionally omitted.
- Most public pages export `serviceMetadata(path)` from `lib/seo.ts`; it generates localized canonical URLs, `ar-EG`, `en`, `x-default`, Open Graph title/description/url/siteName/locale/type, and Twitter summary card.
- Dynamic articles generate metadata from DB article title/excerpt/image in `app/blog/[slug]/page.tsx`; booking-guide metadata is generated from the in-file `guides` object.
- Admin/login/register/my-bookings layouts set `robots: { index:false, follow:false }`.
- `/en/blog/[slug]` is set to `noindex, follow` when `hasEnglishArticle(article)` is false. Therefore `/en/blog/guide-sharm-hurghada` is noindex if the live article lacks a complete English translation; the exact line is `if (locale === "en") metadata.robots = { index: false, follow: true };` in `app/blog/[slug]/page.tsx`.

### 3.2 Per-page metadata source matrix
| Page family | title/description | canonical | robots | og:title/og:description | og:image | hreflang | source |
|---|---|---|---|---|---|---|---|
| `/about` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/about/page.tsx` |
| `/airports` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/airports/page.tsx` |
| `/blog/booking-guides/:slug` | generated in page file/DB | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/blog/booking-guides/[slug]/page.tsx` |
| `/blog` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/blog/page.tsx` |
| `/blog/:slug` | generated in page file/DB | localized URL | page/layout override | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/blog/[slug]/page.tsx` |
| `/borg-el-arab-airport-transfer` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/borg-el-arab-airport-transfer/page.tsx` |
| `/business-travel` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/business-travel/page.tsx` |
| `/cairo-airport-transfer` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/cairo-airport-transfer/page.tsx` |
| `/car-with-driver` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/car-with-driver/page.tsx` |
| `/cars` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/cars/page.tsx` |
| `/cars/:slug` | generated in page file/DB | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/cars/[slug]/page.tsx` |
| `/contact` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/contact/page.tsx` |
| `/fast-track` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/fast-track/page.tsx` |
| `/flights` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/flights/page.tsx` |
| `/hotel-apartments` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/hotel-apartments/page.tsx` |
| `/hotels` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/hotels/page.tsx` |
| `/hurghada-airport-transfer` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/hurghada-airport-transfer/page.tsx` |
| `/` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | page data/image field may be used | generated by pageMetadata when used | `app/page.tsx` |
| `/policies` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/policies/page.tsx` |
| `/privacy` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/privacy/page.tsx` |
| `/private-tours` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/private-tours/page.tsx` |
| `/reviews` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/reviews/page.tsx` |
| `/sharm-airport-transfer` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/sharm-airport-transfer/page.tsx` |
| `/sphinx-airport-transfer` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/sphinx-airport-transfer/page.tsx` |
| `/stays` | localized serviceSeo/pageMetadata | localized URL | indexable unless dynamic article English fallback | generated when pageMetadata is used | NOT FOUND in page source | generated by pageMetadata when used | `app/stays/page.tsx` |

### 3.3 Canonical differences and noindex
- Canonical URL is normally the same locale-prefixed URL as the requested page (`https://www.limo-egypt.com/ar/...` or `/en/...`).
- Exact intentional canonical/robots exception: English article without English content keeps Arabic as the only alternate and sets English `noindex,follow`; see `app/blog/[slug]/page.tsx`.
- `NOT FOUND`: a static source-only proof of every runtime canonical for all DB-generated article records, because article records are read from MongoDB at request time and the audit excludes credentials.

## 4. HEADINGS AND CONTENT

The route table in Â§1 includes a source scan of every page fileâ€™s literal H1/H2/H3. Many headings are translation/data expressions, so the literal source scan reports `NOT FOUND in source` where the rendered heading is supplied by `ui[locale]`, site settings, or database data. Exact rendered heading text and word counts require a browser crawl of every catalogue/article URL; the live crawl below covers the main public service pages.

### 4.1 Image/alt findings
- `app/blog/page.tsx`: src=article.image, alt=NOT FOUND
- `app/login/page.tsx`: src="/image, alt=NOT FOUND
- `app/page.tsx`: src="/team.png" 
                alt="Ø³Ø§Ø¦Ù‚ Ù…Ø­ØªØ±Ù" 
                fill
                , alt=NOT FOUND
- `app/register/page.tsx`: src="/image, alt=NOT FOUND
- `components/ArticleClient.tsx`: src=article.image, alt=NOT FOUND
- `components/ArticleClient.tsx`: src=rel.image, alt=NOT FOUND
- `components/ArticlesCarousel.tsx`: src=article.image, alt=NOT FOUND
- `components/HeroCarousel.tsx`: src=cloudinaryImageUrl(, alt=NOT FOUND

- Hotel placeholder text search:
  - components/HotelsCarousel.tsx

## 5. STRUCTURED DATA (JSON-LD)
- `lib/seo.ts`: openGraph: { title, description, url, siteName: "Limo Egypt", locale: locale === "ar" ? "ar_EG" : "en_US", type: "website", ...(images.length ? { images } : {}) },     en: ["Hotel and Serviced Apartment Quote Guide | Limo Egypt", "Prepare your stay details and compare location, rooms, price and terms before confirming a hotel or serviced apartment offer."], "/stays": {"ar":["Ø­Ø¬Ø² ÙÙ†Ø§Ø¯Ù‚ ÙˆØ´Ù‚Ù‚ ÙÙ†Ø¯Ù‚ÙŠØ© ÙÙŠ Ù…ØµØ± | Ù„ÙŠÙ…Ùˆ Ù…ØµØ±","Ø§Ø®ØªØ± Ø§Ù„ÙÙ†Ø§Ø¯Ù‚ ÙˆØ§Ù„Ø´Ù‚Ù‚ Ø§Ù„ÙÙ†Ø¯Ù‚ÙŠØ© ÙˆØ£Ø±Ø³Ù„ ØªÙØ§ØµÙŠÙ„ Ø§Ù„Ø¥Ù‚Ø§Ù…Ø© Ù„Ø·Ù„Ø¨ Ø¹Ø±Ø¶ Ø­Ø¬Ø²."],"en":["Hotels & Serviced Apartments in Egypt | Limo Egypt","Explore hotels and serviced apartments and request a stay quote."]}, "/policies": {"ar":["Ø§Ù„Ø´Ø±ÙˆØ· ÙˆØ§Ù„Ø£Ø­ÙƒØ§Ù… ÙˆØ³ÙŠØ§Ø³Ø§Øª Ø§Ù„Ø­Ø¬Ø² | Ù„ÙŠÙ…Ùˆ Ù…ØµØ±","Ø±Ø§Ø¬Ø¹ Ø´Ø±ÙˆØ· Ø§Ù„Ø®Ø¯Ù…Ø§Øª ÙˆØ³ÙŠØ§Ø³Ø§Øª Ø·Ù„Ø¨ Ø§Ù„Ø­Ø¬Ø² Ù‚Ø¨Ù„ ØªØ±ØªÙŠØ¨ Ø±Ø­Ù„ØªÙƒ."],"en":["Terms, Conditions & Booking Policies | Limo Egypt","Review our service terms and booking policies before arranging your trip."]}, "/reviews": {"ar":["ØªÙ‚ÙŠÙŠÙ…Ø§Øª Ø¹Ù…Ù„Ø§Ø¡ Ù„ÙŠÙ…Ùˆ Ù…ØµØ± | Ø¢Ø±Ø§Ø¡ ÙˆØªØ¬Ø§Ø±Ø¨ Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡","Ø§Ù‚Ø±Ø£ ØªÙ‚ÙŠÙŠÙ…Ø§Øª Ø¹Ù…Ù„Ø§Ø¡ Ù„ÙŠÙ…Ùˆ Ù…ØµØ± ÙˆØ´Ø§Ø±Ùƒ ØªØ¬Ø±Ø¨ØªÙƒ Ù…Ø¹ Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª ÙˆØ§Ù„Ù†Ù‚Ù„ ÙˆØ§Ù„Ø­Ø¬ÙˆØ²Ø§Øª."],"en":["Limo Egypt Customer Reviews | Travel Experiences","Read Limo Egypt customer reviews and share your experience with our transport and booking services."]},     en: ["Limo Egypt | Hotels, Limousine & Airport Services", "Plan your Egypt trip with Limo Egypt: limousine and car booking, hotels, serviced apartments, airport fast track and flights. Request a tailored quote."],     en: ["Hotel Booking in Egypt & Stay Quotes | Limo Egypt", "Request an Egypt hotel quote by city and budget. Share your arrival and departure dates and guest count to review accommodation options via WhatsApp."],
- `lib/structured-data.ts`: type Organization = { "@type": "Organization"; "@id": string; name: string; url: string }; type BreadcrumbList = { "@type": "BreadcrumbList"; itemListElement: { "@type": "ListItem"; position: number; name: string; item: string }[] }; type Service = { "@type": "Service"; "@id": string; name: string; description: string; url: string; serviceType: string; provider: Organization }; type BlogPosting = { "@type": "BlogPosting"; "@id": string; headline: string; description: string; url: string; mainEntityOfPage: string; inLanguage: string; publisher: Organization; image?: string; datePublished?: string }; type FAQPage = { "@type": "FAQPage"; "@id": string; mainEntity: { "@type": "Question"; name: string; acceptedAnswer: { "@type": "Answer"; text: string } }[] }; export type StructuredNode = Organization | WebSite | BreadcrumbList | Service | BlogPosting | FAQPage; const organization: Organization = { "@type": "Organization", ...publisher, name: "Limo Egypt", url: SITE_URL }; export function organizationGraph(): StructuredNode[] { export function breadcrumbs(locale: Locale, items: { path: string; name: string }[]): BreadcrumbList {   return { "@type": "BreadcrumbList", itemListElement: [{ path: "/", name: locale === "ar" ? "Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©" : "Home" }, ...items].map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: localizedUrl(item.path, locale) })) }; export function serviceGraph(path: string, locale: Locale, name: string, description: string, serviceType: string, parents: { path: string; name: string }[] = []): StructuredNode[] { export function articleGraph(path: string, locale: Locale, article: { title: string; excerpt: string; image: string; date: string }): StructuredNode[] { export function faqGraph(path: string, locale: Locale, faqs: { question: string; answer: string }[]): FAQPage {     "@type": "FAQPage",

Page usage scan:
- app/airports/page.tsx: JSON-LD component/inline usage detected
- app/blog/booking-guides/[slug]/page.tsx: JSON-LD component/inline usage detected
- app/blog/[slug]/page.tsx: JSON-LD component/inline usage detected
- app/business-travel/page.tsx: JSON-LD component/inline usage detected
- app/car-with-driver/page.tsx: JSON-LD component/inline usage detected
- app/cars/[slug]/page.tsx: JSON-LD component/inline usage detected
- app/page.tsx: JSON-LD component/inline usage detected
- app/private-tours/page.tsx: JSON-LD component/inline usage detected

## 6. SITEMAP AND ROBOTS

### 6.1 `app/robots.ts` exact source
```ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/", "/login/", "/register/", "/my-bookings/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

### 6.2 `app/sitemap.ts` exact source
```ts
import type { MetadataRoute } from "next";
import { getDb } from "@/lib/mongodb";
import { localizedUrl, serviceSeo } from "@/lib/seo";
import { hasEnglishArticle } from "@/lib/article-publication";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Public catalogue only; database failure must not publish a partial sitemap.
  const db = await getDb();
  const [cars, articles] = await Promise.all([
    db.collection("cars").find({}, { projection: { slug: 1 } }).toArray(),
    db.collection("articles").find({ published: { $ne: false } }, { projection: { slug: 1, "translations.en.title": 1, "translations.en.excerpt": 1, "translations.en.content": 1 } }).toArray(),
  ]);
  const paths = new Map<string, boolean>(Object.keys(serviceSeo).map(path => [path, true]));
  for (const car of cars) if (typeof car.slug === "string" && car.slug.trim()) paths.set("/cars/" + encodeURIComponent(car.slug), true);
  for (const article of articles) if (typeof article.slug === "string" && article.slug.trim()) paths.set("/blog/" + encodeURIComponent(article.slug), hasEnglishArticle(article));
  return [...paths].flatMap(([path, englishReady]) => (englishReady ? ["ar", "en"] as const : ["ar"] as const).map(locale => ({
    url: localizedUrl(path, locale),
    alternates: { languages: { "ar-EG": localizedUrl(path, "ar"), ...(englishReady ? { en: localizedUrl(path, "en") } : {}), "x-default": localizedUrl(path, "ar") } },
  })));
}
```

### 6.3 Sitemap behavior
- The generator includes every key in `serviceSeo`, DB cars with non-empty `slug`, and published DB articles.
- It emits Arabic and English URLs for every service path and for articles with `hasEnglishArticle(article) === true`; otherwise Arabic only.
- It emits `xhtml:link` alternates through Next metadata serialization.
- No `lastModified` property is returned by the generator: `lastmod` is therefore NOT FOUND in generated sitemap entries.
- Hotel, apartment, flight, and fast-track catalogue records are not individually added by `app/sitemap.ts`; their list pages are included only if their paths are keys in `serviceSeo`.
- Live check: `/robots.txt` returned HTTP 200 and `/sitemap.xml` returned HTTP 200 on 2026-12-29.

## 7. INTERNAL LINKING

### 7.1 Service-page incoming/outgoing links
| Service page | source references found | outgoing literal links |
|---|---|---|
| `/ar/cars` | - `/cars` in `app\car-with-driver\page.tsx`<br>- `/cars` in `app\cars\page.tsx`<br>- `/cars` in `app\cars\[slug]\page.tsx`<br>- `/cars` in `app\page.tsx`<br>- `/cars` in `components\AirportTransferPage.tsx`<br>- `/cars` in `components\ArticleServiceLinks.tsx`<br>- `/cars` in `components\CarCarousel.tsx`<br>- `/cars` in `components\PublicLayout.tsx`<br>- `/cars` in `components\ServiceBookingGuide.tsx` | NOT FOUND/language helper or runtime component |
| `/ar/hotels` | - `/hotels` in `app\blog\booking-guides\[slug]\page.tsx`<br>- `/hotels` in `app\hotels\page.tsx`<br>- `/hotels` in `app\private-tours\page.tsx`<br>- `/hotels` in `components\AirportTransferPage.tsx`<br>- `/hotels` in `components\ArticleServiceLinks.tsx`<br>- `/hotels` in `components\HotelsCarousel.tsx`<br>- `/hotels` in `components\PublicLayout.tsx`<br>- `/hotels` in `components\ServiceBookingGuide.tsx` | NOT FOUND/language helper or runtime component |
| `/ar/hotel-apartments` | - `/hotel-apartments` in `app\blog\booking-guides\[slug]\page.tsx`<br>- `/hotel-apartments` in `app\hotel-apartments\page.tsx`<br>- `/hotel-apartments` in `components\AirportTransferPage.tsx`<br>- `/hotel-apartments` in `components\ApartmentsCarousel.tsx`<br>- `/hotel-apartments` in `components\ArticleServiceLinks.tsx`<br>- `/hotel-apartments` in `components\PublicLayout.tsx`<br>- `/hotel-apartments` in `components\ServiceBookingGuide.tsx` | NOT FOUND/language helper or runtime component |
| `/ar/flights` | - `/flights` in `app\blog\booking-guides\[slug]\page.tsx`<br>- `/flights` in `app\flights\page.tsx`<br>- `/flights` in `app\page.tsx`<br>- `/flights` in `components\FlightCarousel.tsx`<br>- `/flights` in `components\PublicLayout.tsx`<br>- `/flights` in `components\ServiceBookingGuide.tsx` | NOT FOUND/language helper or runtime component |
| `/ar/fast-track` | - `/fast-track` in `app\blog\booking-guides\[slug]\page.tsx`<br>- `/fast-track` in `app\fast-track\page.tsx`<br>- `/fast-track` in `app\page.tsx`<br>- `/fast-track` in `components\FastTrackCarousel.tsx`<br>- `/fast-track` in `components\PublicLayout.tsx`<br>- `/fast-track` in `components\ServiceBookingGuide.tsx` | NOT FOUND/language helper or runtime component |

Pages with zero incoming internal links: static source scan cannot prove runtime links for data-driven components; `NOT FOUND` without a full rendered crawl.

## 8. BOOKING AND FORMS
- `components/admin/BookingCharts.tsx`
- `components/admin/BookingDetailsModal.tsx`
- `components/admin/RecentBookingsTable.tsx`
- `components/BookingForm.tsx`
- `components/ContactForm.tsx`
- `components/FloatingWhatsApp.tsx`
- `components/MyBookingsClient.tsx`
- `components/ServiceBookingGuide.tsx`
- `app/admin/bookings/page.tsx`
- `app/api/admin/bookings/stream/route.ts`
- `app/api/bookings/route.ts`
- `app/api/contact/route.ts`
- `app/api/customer/bookings/route.ts`
- `app/blog/booking-guides/[slug]/page.tsx`
- `app/contact/page.tsx`
- `app/my-bookings/layout.tsx`
- `app/my-bookings/page.tsx`

Observed implementation patterns from source:
- Booking UI is component-driven and submits to API routes under `app/api/...`; WhatsApp links are built from site settings/service numbers and prepared messages.
- Customer booking storage is MongoDB via `lib/data.ts` collections (for example `bookings`); fallback JSON files are used for selected catalogue/settings reads when DB access fails.
- Exact fields vary by service component. Source scan found booking forms/components but a complete field-by-field rendered matrix requires opening each modal/state; `NOT FOUND` for any field not statically identifiable in the route source.
- Prices may be catalogue fields or quote/request fields; no claim of a universal hardcoded price is made here.

## 9. PERFORMANCE AND ERRORS
- Next image optimization is enabled in `next.config.ts` with qualities `[50,60,70,75]` and remote patterns for `images.unsplash.com` and `res.cloudinary.com`.
- Homepage live HTML contains Next image preloads and `/_next/image` URLs for the hero image; exact complete homepage image-size inventory is NOT FOUND without a browser network trace.
- Live HTTP checks on 2026-12-29: `/ar`, `/en`, `/robots.txt`, `/sitemap.xml`, `/ar/cars`, `/ar/hotels`, `/ar/hotel-apartments`, `/ar/flights` returned HTTP 200.
- 404/500 URL inventory: NOT FOUND (no exhaustive URL crawler was run).
- Console errors and failed resource loads: NOT FOUND (requires browser DevTools/Playwright capture; source inspection cannot establish them).

## 10. FORMAT OF THE FILE
- This is the single Markdown export requested: `docs/technical-seo-audit-limo-egypt-2026-12-29.md`.
- Sections are numbered 1â€“10 to match the request.
- Where a value could not be established from the source tree or safe public HTTP checks, the report states `NOT FOUND` and identifies the missing runtime evidence.
- No passwords, API keys, access tokens, connection strings, or environment-variable values are included.
