"use client";

import type { Booking, BookingStatus } from "@/lib/types";

const STATUS_CONFIG: Record<BookingStatus, { label: string; color: string; bg: string }> = {
  new:       { label: "جديد",   color: "#3b82f6", bg: "bg-blue-500" },
  confirmed: { label: "مؤكد",  color: "#10b981", bg: "bg-emerald-500" },
  completed: { label: "مكتمل", color: "#64748b", bg: "bg-slate-500" },
  cancelled: { label: "ملغي",  color: "#f43f5e", bg: "bg-rose-500" },
};

const TYPE_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  car:        { label: "سيارات ليموزين", color: "#d0a755", bg: "bg-[#d0a755]" },
  fast_track: { label: "مسار سريع VIP",  color: "#8b5cf6", bg: "bg-purple-500" },
  hotel:      { label: "حجوزات فنادق",   color: "#06b6d4", bg: "bg-cyan-500" },
};

export function BookingStatusChart({ bookings }: { bookings: Booking[] }) {
  const total = bookings.length || 1;
  const counts = Object.entries(STATUS_CONFIG).map(([status, cfg]) => ({
    ...cfg,
    status,
    count: bookings.filter(b => b.status === status).length,
  }));

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-black text-[#1a2b3c] text-base tracking-tight">حالة الحجوزات التشغيلية</h3>
          <p className="text-xs text-slate-400 font-medium mt-0.5">توزيع الطلبات حسب حالة المعالجة</p>
        </div>
        <span className="text-xs font-black px-3 py-1 bg-slate-100 rounded-full text-slate-600">
          إجمالي {bookings.length}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-center my-auto py-2">
        {/* Animated SVG Donut Chart */}
        <div className="flex items-center justify-center">
          <DonutChart segments={counts.map(c => ({ value: c.count, color: c.color }))} total={bookings.length} />
        </div>

        {/* Legend Breakdown */}
        <div className="space-y-3">
          {counts.map(({ label, color, count }) => {
            const percentage = Math.round((count / total) * 100);
            return (
              <div key={label} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100/80 flex items-center justify-between transition-all hover:bg-slate-100/50">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: color }} />
                  <span className="text-xs font-bold text-[#1a2b3c]">{label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-[#1a2b3c]">{count}</span>
                  <span className="text-[11px] font-bold text-slate-400">({percentage}%)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function BookingTypeChart({ bookings }: { bookings: Booking[] }) {
  const total = bookings.length || 1;
  const counts = Object.entries(TYPE_CONFIG).map(([type, cfg]) => ({
    ...cfg,
    type,
    count: bookings.filter(b => b.type === type).length,
  }));

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-black text-[#1a2b3c] text-base tracking-tight">تصنيف الخدمات المطلوبة</h3>
          <p className="text-xs text-slate-400 font-medium mt-0.5">نسبة الإقبال على أقسام الخدمات</p>
        </div>
      </div>

      <div className="space-y-5 my-auto">
        {counts.map(({ label, color, count }) => {
          const pct = Math.round((count / total) * 100);
          return (
            <div key={label} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-xs font-bold text-[#1a2b3c]">{label}</span>
                </div>
                <span className="text-xs font-black text-[#1a2b3c]">{count} طلب ({pct}%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200/50">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out shadow-sm"
                  style={{ width: `${pct}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-400 font-medium">الخدمة الأكثر طلباً: <strong className="text-[#d0a755]">ليموزين المطارات والرحلات</strong></p>
      </div>
    </div>
  );
}

export function RevenueTrendChart({ bookings: _bookings }: { bookings: Booking[] }) {
  void _bookings;
  return <div className="space-y-3"><h3 className="font-black text-[#1a2b3c]">الإيرادات غير متاحة</h3><p className="text-sm text-slate-500">تحتاج مبالغ الحجوزات إلى مراجعة العملة وحالة الدفع قبل حساب الإيرادات.</p></div>;
}

function DonutChart({ segments, total }: { segments: { value: number; color: string }[]; total: number }) {
  const size = 120;
  const r = 42;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  const totalVal = segments.reduce((a, s) => a + s.value, 0) || 1;
  const slices = segments.map(seg => {
    const ratio = seg.value / totalVal;
    const dash = ratio * circumference;
    const slice = { ...seg, dash, offset };
    offset += dash;
    return slice;
  });

  return (
    <div className="relative group">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f5f9" strokeWidth="12" />
        {slices.map((s, i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="12"
            strokeDasharray={`${s.dash} ${circumference - s.dash}`}
            strokeDashoffset={-s.offset}
            strokeLinecap="round"
            className="transition-all duration-700 hover:opacity-80 cursor-pointer"
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <p className="text-2xl font-black text-[#1a2b3c] leading-none">{total}</p>
          <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">طلب</p>
        </div>
      </div>
    </div>
  );
}
