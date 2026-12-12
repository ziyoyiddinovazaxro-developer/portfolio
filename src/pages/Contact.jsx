import React, { useState } from "react";
import { Send, Globe, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setMessage("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] uppercase tracking-wider">
          Contact
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#25213A]">
          Men Bilan Bog‘lanish
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#25213A]/75">
          Loyihalar, hamkorlik yoki savollar bo‘yicha Telegram va Netlify sahifalarim orqali bog‘lanishingiz mumkin.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          href="https://t.me/kim_.jiwoo"
          target="_blank"
          rel="noopener noreferrer"
          className="zaxro-card p-7 flex items-center justify-between hover:-translate-y-1 transition-transform"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
              Telegram
            </span>
            <h2 className="mt-1 font-display font-extrabold text-xl text-[#25213A]">
              https://t.me/kim_.jiwoo
            </h2>
            <p className="mt-1 text-sm text-[#25213A]/70">Tezkor xabar yuborish</p>
          </div>
          <div className="w-12 h-12 rounded-2xl zaxro-gradient-bg text-white flex items-center justify-center shrink-0">
            <Send className="w-5 h-5" />
          </div>
        </a>

        <a
          href="https://netlify.com/ablazovazaxro"
          target="_blank"
          rel="noopener noreferrer"
          className="zaxro-card p-7 flex items-center justify-between hover:-translate-y-1 transition-transform"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              Netlify
            </span>
            <h2 className="mt-1 font-display font-extrabold text-xl text-[#25213A]">
              https://netlify.com/ablazovazaxro
            </h2>
            <p className="mt-1 text-sm text-[#25213A]/70">Deploy qilingan loyihalar profili</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5" />
          </div>
        </a>
      </div>

      {/* Quick Message Note Form */}
      <form onSubmit={handleSubmit} className="zaxro-card p-7 sm:p-8 space-y-4">
        <h2 className="font-display font-bold text-xl text-[#25213A]">Xabar Qoldirish</h2>
        {sent && (
          <div className="p-4 rounded-2xl bg-[#EDE9FE] text-[#6D28D9] text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Xabaringiz tayyorlandi! Tezkor aloqa uchun Telegram tugmasidan ham foydalanishingiz mumkin.
          </div>
        )}
        <div>
          <label className="block text-sm font-semibold text-[#25213A] mb-1.5">Ismingiz</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ismingizni kiriting"
            className="w-full px-4 py-3 rounded-xl border border-[#A855F7]/25 bg-[#F8FAFC] text-[#25213A] focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#25213A] mb-1.5">Xabar</label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Xabaringizni yozing..."
            className="w-full px-4 py-3 rounded-xl border border-[#A855F7]/25 bg-[#F8FAFC] text-[#25213A] focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
        <button type="submit" className="px-6 py-3 text-sm zaxro-btn-primary cursor-pointer">
          Xabarni Yuborish
        </button>
      </form>
    </div>
  );
}
