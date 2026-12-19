import type { Booking } from "@/lib/types";

const MAX_MESSAGE_LENGTH = 3900;

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]!);
}

function formatBooking(booking: Booking): string {
  const phoneDigits = booking.phone.replace(/\D/g, "");
  const whatsapp = phoneDigits ? `https://wa.me/${phoneDigits}` : "";
  const lines = [
    "<b>🔔 حجز جديد — Limo Masr</b>",
    `🧾 <b>رقم الحجز:</b> <code>${escapeHtml(booking.id)}</code>`,
    `👤 <b>اسم العميل:</b> ${escapeHtml(booking.customerName)}`,
    `📞 <b>الهاتف:</b> ${escapeHtml(booking.phone)}${whatsapp ? ` (<a href="${whatsapp}">فتح واتساب</a>)` : ""}`,
    `🚘 <b>الخدمة:</b> ${escapeHtml(booking.serviceName)} (${escapeHtml(booking.type)})`,
    `📅 <b>التاريخ:</b> ${escapeHtml(booking.dateFrom || booking.date)}${booking.dateTo ? ` — ${escapeHtml(booking.dateTo)}` : ""}`,
    `👥 <b>عدد الأفراد:</b> ${escapeHtml(booking.passengers ?? 1)}`,
    booking.price !== undefined ? `💵 <b>السعر:</b> ${escapeHtml(booking.price)}` : "",
    booking.totalPrice !== undefined ? `💰 <b>الإجمالي:</b> ${escapeHtml(booking.totalPrice)}` : "",
    `📥 <b>المصدر:</b> ${booking.source === "whatsapp" ? "واتساب" : "الموقع"}`,
    booking.isForOther ? `🧑‍🤝‍🧑 <b>الحجز لشخص آخر:</b> ${escapeHtml(booking.otherPersonName || "نعم")}` : "",
    booking.otherPersonPhone ? `📲 <b>هاتف الشخص:</b> ${escapeHtml(booking.otherPersonPhone)}` : "",
    booking.otherPersonLocation ? `📍 <b>موقع الشخص:</b> ${escapeHtml(booking.otherPersonLocation)}` : "",
    booking.notes ? `📝 <b>ملاحظات:</b> ${escapeHtml(booking.notes)}` : "",
    `🕒 <b>وقت الطلب:</b> ${escapeHtml(new Date(booking.createdAt).toLocaleString("ar-EG", { timeZone: "Africa/Cairo" }))}`,
  ].filter(Boolean);
  let message = lines.join("\n");
  if (message.length > MAX_MESSAGE_LENGTH) message = `${message.slice(0, MAX_MESSAGE_LENGTH - 30)}\n… (تم اختصار التفاصيل)`;
  return message;
}

export async function sendTelegramBookingNotification(booking: Booking): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return;

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: formatBooking(booking), parse_mode: "HTML", disable_web_page_preview: true }),
    signal: AbortSignal.timeout(5000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Telegram returned HTTP ${response.status}`);
}