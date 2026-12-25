import { site } from '@/config/site';

type LeadUserData = {
  phone_sha256_e164?: string;
  phone_sha256_digits?: string;
  email_sha256?: string;
  email_sha256_google?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** SHA-256, hex, küçük harf, 64 karakter */
async function sha256(value: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Telefonu ülke kodlu, yalnızca rakam biçimine çevirir (905321234567). Geçersizse null. */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  else if (!trimmed.startsWith('+')) {
    if (digits.length === 11 && digits.startsWith('0')) digits = `90${digits.slice(1)}`;
    else if (digits.length === 10 && !digits.startsWith('0')) digits = `90${digits}`;
  }
  // +90 (0532) ... yazımındaki fazladan 0
  if (digits.length === 13 && digits.startsWith('900')) digits = `90${digits.slice(3)}`;
  if (digits.startsWith('90') && digits.length !== 12) return null;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

export async function buildLeadUserData(phone?: string, email?: string): Promise<LeadUserData> {
  const data: LeadUserData = {};

  const digits = normalizePhone(phone ?? '');
  if (digits) {
    data.phone_sha256_e164 = await sha256(`+${digits}`); // Google + TikTok
    data.phone_sha256_digits = await sha256(digits); // Meta
  }

  const mail = (email ?? '').replace(/\s/g, '').toLowerCase();
  if (mail) {
    const at = mail.lastIndexOf('@');
    const domain = mail.slice(at + 1);
    const isGmail = domain === 'gmail.com' || domain === 'googlemail.com';
    const googleMail = isGmail ? `${mail.slice(0, at).replace(/\./g, '')}@${domain}` : mail;
    data.email_sha256 = await sha256(mail); // Meta + TikTok
    data.email_sha256_google = await sha256(googleMail); // Google
  }

  return data;
}

/**
 * Yalnızca form BAŞARIYLA gönderildikten sonra (varsa yönlendirmeden önce) çağrılır.
 * dataLayer'a ham telefon, e-posta, ad veya mesaj yazılmaz. Hata fırlatmaz.
 */
export async function trackLead({ phone, email }: { phone?: string; email?: string }): Promise<void> {
  let userData: LeadUserData = {};
  try {
    userData = await buildLeadUserData(phone, email);
  } catch {
    // Hash alınamazsa (ör. HTTPS dışı ortam) dönüşüm kullanıcı verisi olmadan gönderilir
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ lead_user_data: null });
  window.dataLayer.push({
    event: 'generate_lead',
    kurum: site.brandName,
    lead_user_data: userData,
  });
}
