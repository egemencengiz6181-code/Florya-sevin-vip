'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, MessageCircle, Building2, Loader2, CheckCircle2, Instagram } from 'lucide-react';
import dynamic from 'next/dynamic';
import { site } from '@/config/site';
import KvkkConsent from '@/components/shared/KvkkConsent';
import { trackLead } from '@/lib/lead-tracking';

const LocationMap = dynamic(() => import('@/components/shared/LocationMap'), {
  ssr: false,
  loading: () => <div className="h-[450px] bg-background" />,
});

const inputCls =
  'w-full px-5 py-4 rounded-2xl bg-background/60 border border-black/10 dark:border-white/10 focus:border-[#E35205] outline-none transition-colors text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/30';

export default function ContactPage() {
  const t = useTranslations('Contact');
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !consent) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', ...form, consent }),
      });
      if (!res.ok) throw new Error('send failed');
      await trackLead({ phone: form.phone, email: form.email });
      setSent(true);
    } catch {
      setError(`Mesajınız gönderilemedi. Lütfen ${site.phoneDisplay} numarasından bizi arayın veya WhatsApp'tan yazın.`);
    } finally {
      setLoading(false);
    }
  };

  const infoItems = [
    {
      icon: MapPin,
      title: t('info.address'),
      content: (
        <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E35205] transition-colors">
          {site.address.full}
        </a>
      ),
    },
    {
      icon: Phone,
      title: t('info.phone'),
      content: (
        <a href={`tel:${site.phoneE164}`} className="hover:text-[#E35205] transition-colors">
          {site.phoneDisplay}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      content: (
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-[#E35205] transition-colors">
          WhatsApp ile hemen yazın
        </a>
      ),
    },
    {
      icon: Mail,
      title: t('info.email'),
      content: (
        <a href={`mailto:${site.email}`} className="hover:text-[#E35205] transition-colors">
          {site.email.split('@')[0]}
          <wbr />@{site.email.split('@')[1]}
        </a>
      ),
    },
    {
      icon: Instagram,
      title: 'Instagram',
      content: (
        <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#E35205] transition-colors">
          @floryasevincvip
        </a>
      ),
    },
    {
      icon: Building2,
      title: 'Yasal Unvan',
      content: (
        <span>
          {site.legalName}
          <br />
          <a href={site.abdPageUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[#E35205] transition-colors">
            {site.parentOrganization.name}
          </a>{' '}
          kurumudur.
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen pt-36 md:pt-44 pb-24 relative overflow-hidden bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-slate-900 dark:text-white leading-tight tracking-tight"
          >
            {t('title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-500 dark:text-white/50 max-w-2xl mx-auto font-light"
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <ul className="space-y-8">
              {infoItems.map(({ icon: Icon, title, content }) => (
                <li key={title} className="flex gap-5 items-start">
                  <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl bg-[#E35205]/10 flex items-center justify-center border border-[#E35205]/15">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-[#E35205]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base md:text-lg font-semibold mb-1 text-slate-900 dark:text-white">{title}</h2>
                    <div className="text-slate-600 dark:text-white/55 font-light leading-relaxed">{content}</div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 sm:p-10 rounded-[32px] bg-slate-100 dark:bg-white/[0.03] border border-black/10 dark:border-white/10"
          >
            {sent ? (
              <div className="flex flex-col items-center py-12 gap-4 text-center" role="status">
                <div className="w-16 h-16 rounded-full bg-[#E35205]/15 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#E35205]" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('form.success_title')}</h2>
                <p className="text-sm text-slate-500 dark:text-white/50">{t('form.success_text')}</p>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit} noValidate={false}>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Ön Kayıt ve Bilgi Formu</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="c-name" className="text-sm font-medium text-slate-600 dark:text-white/60 ml-1">
                      {t('form.name')} <span className="text-[#E35205]">*</span>
                    </label>
                    <input id="c-name" required autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder={t('form.name_placeholder')} className={inputCls} />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="c-phone" className="text-sm font-medium text-slate-600 dark:text-white/60 ml-1">
                      {t('form.phone')} <span className="text-[#E35205]">*</span>
                    </label>
                    <input id="c-phone" required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder={t('form.phone_placeholder')} className={inputCls} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-email" className="text-sm font-medium text-slate-600 dark:text-white/60 ml-1">{t('form.email')}</label>
                  <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder={t('form.email_placeholder')} className={inputCls} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-subject" className="text-sm font-medium text-slate-600 dark:text-white/60 ml-1">{t('form.subject')}</label>
                  <input id="c-subject" value={form.subject} onChange={(e) => set('subject', e.target.value)} placeholder="Ör. 8. sınıf LGS programı" className={inputCls} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-message" className="text-sm font-medium text-slate-600 dark:text-white/60 ml-1">{t('form.message')}</label>
                  <textarea id="c-message" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder={t('form.message_placeholder')} className={`${inputCls} resize-none`} />
                </div>
                <KvkkConsent id="kvkk-contact" checked={consent} onChange={setConsent} />
                {error && (
                  <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading || !consent}
                  className="w-full py-4 bg-[#E35205] hover:bg-[#A03500] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {loading ? t('form.sending') : t('form.send')}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <LocationMap />
    </div>
  );
}
