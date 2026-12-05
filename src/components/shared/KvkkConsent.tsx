'use client';

import { Link } from '@/navigation';

export default function KvkkConsent({
  checked,
  onChange,
  id = 'kvkk-consent',
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  id?: string;
}) {
  return (
    <label htmlFor={id} className="flex items-start gap-3 text-xs leading-relaxed text-slate-500 dark:text-white/50 cursor-pointer select-none">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#E35205]"
      />
      <span>
        <Link href="/kvkk-aydinlatma-metni" target="_blank" className="text-[#E35205] underline underline-offset-2">
          KVKK Aydınlatma Metni
        </Link>
        &apos;ni okudum; iletişim bilgilerimin ön kayıt ve bilgilendirme amacıyla işlenmesini ve benimle iletişime geçilmesini kabul ediyorum.{' '}
        <Link href="/gizlilik-politikasi" target="_blank" className="underline underline-offset-2">
          Gizlilik Politikası
        </Link>
      </span>
    </label>
  );
}
