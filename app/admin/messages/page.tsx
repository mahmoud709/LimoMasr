"use client";

import { useState } from "react";
import type { ContactMessage } from "@/lib/types";
import { FiTrash2, FiCheckCircle, FiChevronRight, FiChevronLeft, FiAlertTriangle } from "react-icons/fi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/admin/ToastProvider";

function formatDateTime(val: string) {
  try {
    if (!val) return "";
    const d = new Date(val);
    if (isNaN(d.getTime())) return val;
    return new Intl.DateTimeFormat("ar-EG", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }).format(d);
  } catch (e) {
    return val;
  }
}

export default function MessagesPage() {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  const [page, setPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const limit = 10;

  const { data, isLoading } = useQuery<{ messages: ContactMessage[], total: number }>({
    queryKey: ["messages", page],
    queryFn: async () => {
      const res = await fetch(`/api/admin/messages?page=${page}&limit=${limit}`, { cache: "no-store" });
      if (!res.ok) throw new Error("فشل في جلب الرسائل");
      return res.json();
    }
  });

  const messages = data?.messages || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, read }: { id: string; read: boolean }) => {
      const res = await fetch("/api/admin/messages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, read }),
      });
      if (!res.ok) throw new Error("فشل في تحديث حالة الرسالة");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      toast.success("تم التحديث بنجاح");
    },
    onError: (err: any) => {
      toast.error(err.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/messages?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("فشل في حذف الرسالة");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      toast.success("تم الحذف بنجاح");
    },
    onError: (err: any) => {
      toast.error(err.message);
    },
  });

  return (
    <main className="flex-1 min-w-0 max-w-full p-4 sm:p-6 lg:p-8 overflow-x-hidden">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1a2b3c]">رسائل اتصل بنا</h1>
          <p className="text-sm text-[#1a2b3c]/50 mt-1">{total} رسالة إجمالاً</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-black/5 overflow-hidden flex flex-col">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full table-fixed text-sm text-right">
            <thead>
              <tr className="bg-[#f8f9fa] border-b border-black/5">
                {["المرسل", "البريد الإلكتروني", "الهاتف", "الرسالة", "التاريخ", "الحالة", "إجراء"].map(h => (
                  <th key={h} className="px-5 py-3.5 text-xs font-black text-[#1a2b3c]/40 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center text-[#1a2b3c]/30 text-sm">جاري التحميل…</td></tr>
              ) : messages.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-16 text-center text-[#1a2b3c]/30 text-sm">لا توجد رسائل</td></tr>
              ) : messages.map(msg => (
                <tr key={msg.id} className={`border-t border-black/5 hover:bg-[#f8f9fa] transition-colors ${!msg.read ? "bg-blue-50/30" : ""}`}>
                  <td className="px-5 py-4 font-bold text-[#1a2b3c]">{msg.name}</td>
                  <td className="px-5 py-4 text-[#1a2b3c]/60 font-mono text-left break-words" dir="ltr">{msg.email}</td>
                  <td className="px-5 py-4 text-[#1a2b3c]/60 font-mono text-left break-words" dir="ltr">{msg.phone || "-"}</td>
                  <td className="px-5 py-4 text-[#1a2b3c]/70 max-w-xs break-words"><button type="button" onClick={() => setSelectedMessage(msg)} className="block max-w-xs text-right line-clamp-2 hover:text-[#d0a755] transition-colors" title="عرض الرسالة كاملة">{msg.message}</button></td>
                  <td className="px-5 py-4 text-[#1a2b3c]/50" dir="ltr">{formatDateTime(msg.createdAt)}</td>
                  <td className="px-5 py-4">
                    {msg.read ? (
                      <span className="px-3 py-1 rounded-full text-xs font-black border bg-gray-50 text-gray-600 border-gray-200">
                        مقروءة
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-black border bg-blue-50 text-blue-700 border-blue-200">
                        جديدة
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 flex items-center gap-2">
                    <button
                      onClick={() => updateStatusMutation.mutate({ id: msg.id, read: !msg.read })}
                      disabled={updateStatusMutation.isPending}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${msg.read ? "text-gray-400 hover:text-blue-600 hover:bg-blue-50" : "text-blue-600 bg-blue-50 hover:bg-blue-100"}`}
                      title={msg.read ? "تحديد كغير مقروءة" : "تحديد كمقروءة"}
                    >
                      <FiCheckCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(msg.id)}
                      disabled={deleteMutation.isPending}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="حذف"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Mobile message cards: avoids forcing a wide table on small screens */}
        <div className="md:hidden divide-y divide-black/5">
          {isLoading ? (
            <div className="px-5 py-16 text-center text-[#1a2b3c]/30 text-sm">جاري التحميل…</div>
          ) : messages.length === 0 ? (
            <div className="px-5 py-16 text-center text-[#1a2b3c]/30 text-sm">لا توجد رسائل</div>
          ) : messages.map(msg => (
            <article key={msg.id} className={`p-4 space-y-3 ${!msg.read ? "bg-blue-50/30" : ""}`} dir="rtl">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-black text-[#1a2b3c] truncate">{msg.name}</h3>
                  <p className="text-xs text-[#1a2b3c]/60 font-mono break-all" dir="ltr">{msg.email}</p>
                  {msg.phone && <p className="text-xs text-[#1a2b3c]/60 font-mono" dir="ltr">{msg.phone}</p>}
                </div>
                <span className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-black border ${msg.read ? "bg-gray-50 text-gray-600 border-gray-200" : "bg-blue-50 text-blue-700 border-blue-200"}`}>
                  {msg.read ? "مقروءة" : "جديدة"}
                </span>
              </div>
              <button type="button" onClick={() => setSelectedMessage(msg)} className="w-full rounded-xl bg-slate-50 border border-slate-100 p-3 text-right text-sm leading-7 text-[#1a2b3c]/75 line-clamp-3 hover:border-[#d0a755]/50 transition-colors">
                {msg.message}
              </button>
              <div className="flex items-center justify-between gap-3">
                <time className="text-[11px] text-[#1a2b3c]/50" dir="ltr">{formatDateTime(msg.createdAt)}</time>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateStatusMutation.mutate({ id: msg.id, read: !msg.read })} className="w-8 h-8 rounded-full flex items-center justify-center text-blue-600 bg-blue-50" aria-label="تغيير حالة القراءة"><FiCheckCircle className="w-4 h-4" /></button>
                  <button onClick={() => setDeleteConfirm(msg.id)} className="w-8 h-8 rounded-full flex items-center justify-center text-red-400 bg-red-50" aria-label="حذف الرسالة"><FiTrash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="border-t border-black/5 p-4 flex items-center justify-between bg-[#f8f9fa]">
            <p className="text-sm text-[#1a2b3c]/60 font-medium">
              صفحة {page} من {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1 || isLoading}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-black/10 text-[#1a2b3c] hover:bg-[#d0a755] hover:border-[#d0a755] disabled:opacity-50 disabled:hover:bg-white disabled:hover:border-black/10 transition-colors"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages || isLoading}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-black/10 text-[#1a2b3c] hover:bg-[#d0a755] hover:border-[#d0a755] disabled:opacity-50 disabled:hover:bg-white disabled:hover:border-black/10 transition-colors"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-[#0F1115]/80 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="نص الرسالة">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] overflow-hidden flex flex-col" dir="rtl">
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-start justify-between gap-4">
              <div className="min-w-0"><h2 className="text-lg font-black text-[#1a2b3c]">رسالة من {selectedMessage.name}</h2><p className="text-xs text-slate-400 mt-1 break-all" dir="ltr">{selectedMessage.email}</p></div>
              <button type="button" onClick={() => setSelectedMessage(null)} className="shrink-0 px-3 py-2 rounded-xl bg-slate-100 text-[#1a2b3c] font-black text-xs">إغلاق</button>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto"><p className="whitespace-pre-wrap break-words text-sm sm:text-base leading-8 text-[#1a2b3c]">{selectedMessage.message}</p></div>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1115]/80 backdrop-blur-md">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
            <div className="p-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mb-5">
                <FiAlertTriangle className="w-8 h-8" strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-black text-[#1a2b3c] mb-2">تأكيد الحذف</h3>
              <p className="text-sm text-slate-500 mb-8 font-medium">هل أنت متأكد من رغبتك في حذف هذه الرسالة بشكل نهائي؟ لا يمكن التراجع عن هذه الخطوة.</p>
              <div className="flex gap-3 w-full">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-3.5 rounded-xl font-black text-[#1a2b3c] bg-slate-100 hover:bg-slate-200 transition-colors">
                  إلغاء
                </button>
                <button onClick={() => { deleteMutation.mutate(deleteConfirm!); setDeleteConfirm(null); }} className="flex-1 py-3.5 rounded-xl font-black text-white bg-rose-500 hover:bg-rose-600 shadow-md transition-all">
                  نعم، احذف
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
