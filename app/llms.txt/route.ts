import { NextResponse } from "next/server";

export const dynamic = "force-static";

export function GET() {
  const content = `# Limo Egypt

Limo Egypt provides travel and transportation services in Egypt.

## Primary services
- Private cars and limousines with a driver across Egypt
- Cairo International and Sphinx International airport pickup and drop-off
- Hurghada, Sharm El Sheikh and Borg El Arab airport transfer enquiries
- Hotel and serviced apartment booking enquiries
- Cairo International Airport Fast Track
- Flight booking enquiries
- Private trips and corporate travel arrangements

## How to make an enquiry
Customers share trip details through the website or WhatsApp. The team checks availability and provides a final quote before confirmation.

## Service scope and confirmation
Availability, final price and included items must be confirmed with Limo Egypt before booking. A submitted enquiry is not itself proof of availability or a confirmed reservation.

## Main pages
- [Website](https://www.limo-egypt.com/ar)
- [English](https://www.limo-egypt.com/en)
- [Airport services](https://www.limo-egypt.com/ar/airports)
- [Car with driver](https://www.limo-egypt.com/ar/car-with-driver)
- [Cairo Airport](https://www.limo-egypt.com/ar/cairo-airport-transfer)
- [Contact](https://www.limo-egypt.com/ar/contact)

## Customer care
Use the website contact page or WhatsApp details shown on the service page. Do not invent prices, availability, inclusions or transfer details.
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
