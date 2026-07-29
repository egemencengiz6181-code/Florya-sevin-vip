"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

export default function FormPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    grade: "",
    currentSchool: "",
    district: "",
    program: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const gradeOptions = [
    "5. Sınıf",
    "6. Sınıf",
    "7. Sınıf",
    "8. Sınıf",
    "9. Sınıf",
    "10. Sınıf",
    "11. Sınıf",
    "12. Sınıf",
    "Mezun",
  ];

  const programOptions = [
    "Ortaokul Programı",
    "Lise Programı",
    "Destek & Analiz",
    "Henüz Karar Vermedim",
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `${formData.studentName} (Veli: ${formData.parentName})`,
          email: formData.email || "form@landing.com",
          subject: `Reklam Formu - ${formData.grade} - ${formData.program}`,
          message: `Öğrenci: ${formData.studentName}
Veli: ${formData.parentName}
Telefon: ${formData.phone}
Sınıf: ${formData.grade}
Okul: ${formData.currentSchool}
İlçe: ${formData.district}
Program: ${formData.program}
${formData.notes ? `\nNot: ${formData.notes}` : ""}`,
        }),
      });

      if (!response.ok) throw new Error("Form gönderilemedi");

      setIsSuccess(true);
    } catch (err) {
      setError("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Başvurunuz Alındı
          </h2>
          <p className="text-slate-600 dark:text-white/60 mb-8">
            En kısa sürede sizinle iletişime geçeceğiz.
          </p>
          <a
            href="/"
            className="inline-block px-6 py-3 rounded-xl bg-[#E35205] hover:bg-[#A03500] text-white font-semibold transition-all"
          >
            Ana Sayfaya Dön
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Logo */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-8"
        >
          <div className="relative w-32 h-32">
            <Image
              src="/logos/Sevinc-Koleji-Logo.png"
              alt="Florya Sevinç VIP"
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>

        {/* Başlık */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Ön Kayıt Formu
          </h1>
          <p className="text-slate-600 dark:text-white/60">
            Formu doldurun, sizinle en kısa sürede iletişime geçelim.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Öğrenci Adı Soyadı */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              Öğrenci Adı Soyadı <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.studentName}
              onChange={(e) =>
                setFormData({ ...formData, studentName: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
              placeholder="Öğrenci adı soyadı"
            />
          </div>

          {/* Veli Adı Soyadı */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              Veli Adı Soyadı <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.parentName}
              onChange={(e) =>
                setFormData({ ...formData, parentName: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
              placeholder="Veli adı soyadı"
            />
          </div>

          {/* Telefon */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              Telefon Numarası <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
              placeholder="05XX XXX XX XX"
            />
          </div>

          {/* E-posta (opsiyonel) */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              E-posta
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
              placeholder="ornek@email.com"
            />
          </div>

          {/* Sınıf */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              Önümüzdeki Yıl Sınıfı <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.grade}
              onChange={(e) =>
                setFormData({ ...formData, grade: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
            >
              <option value="">Sınıf seçin</option>
              {gradeOptions.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
          </div>

          {/* Mevcut Okul */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              Mevcut Okulu <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.currentSchool}
              onChange={(e) =>
                setFormData({ ...formData, currentSchool: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
              placeholder="Okul adı"
            />
          </div>

          {/* İlçe */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              Bulunduğunuz İlçe <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.district}
              onChange={(e) =>
                setFormData({ ...formData, district: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
              placeholder="Florya, Bakırköy, vb."
            />
          </div>

          {/* Program */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              İlgilendiğiniz Program <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.program}
              onChange={(e) =>
                setFormData({ ...formData, program: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all"
            >
              <option value="">Program seçin</option>
              {programOptions.map((program) => (
                <option key={program} value={program}>
                  {program}
                </option>
              ))}
            </select>
          </div>

          {/* Ek Not (opsiyonel) */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-white/80 mb-2">
              Ek Not
            </label>
            <textarea
              rows={4}
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-background/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E35205]/50 transition-all resize-none"
              placeholder="Varsa eklemek istediğiniz notlar..."
            />
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-8 py-4 rounded-2xl bg-[#E35205] hover:bg-[#A03500] text-white font-semibold text-lg flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(227,82,5,0.3)] hover:shadow-[0_0_32px_rgba(227,82,5,0.5)]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Gönderiliyor...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Başvuruyu Gönder
              </>
            )}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
