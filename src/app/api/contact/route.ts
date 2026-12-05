import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { site } from '@/config/site';

export const runtime = 'nodejs';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT ?? 465),
  secure: Number(process.env.SMTP_PORT ?? 465) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/** Formdan gelen her değeri HTML'e güvenle yerleştirmek için kaçışla. */
function esc(v: unknown, max = 2000): string {
  const s = Array.isArray(v) ? v.join(', ') : v == null ? '' : String(v);
  return s
    .slice(0, max)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\n/g, '<br />');
}

function row(label: string, value: unknown) {
  return `<tr><td style="padding:8px 0;color:#64748b;width:150px;vertical-align:top">${label}</td><td style="padding:8px 0;color:#0f172a">${esc(value) || '—'}</td></tr>`;
}

function wrap(title: string, rows: string, message?: unknown) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;color:#0f172a;padding:32px;border-radius:16px;border:1px solid #fde1d3">
    <h1 style="color:#E35205;font-size:22px;margin:0 0 24px">${title}</h1>
    <table style="width:100%;border-collapse:collapse">${rows}</table>
    ${message ? `<h2 style="color:#E35205;font-size:16px;margin-top:24px">Mesaj</h2><p style="background:#fff7f2;padding:16px;border-radius:8px;border-left:3px solid #E35205">${esc(message, 5000)}</p>` : ''}
    <hr style="border:none;border-top:1px solid #fde1d3;margin:32px 0" />
    <p style="color:#94a3b8;font-size:12px">${site.legalName} — web sitesi formu · KVKK onayı: Evet</p>
  </div>`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: 'invalid_json' }, { status: 400 });
  }

  const { type, ...data } = body;
  const name = String(data.name ?? '').trim();
  const phone = String(data.phone ?? '').trim();
  const email = String(data.email ?? '').trim();

  // Bot tuzağı (honeypot) — doldurulmuşsa sessizce kabul et
  if (data.website_url) return NextResponse.json({ success: true });

  if (!name || name.length > 200) {
    return NextResponse.json({ success: false, error: 'name_required' }, { status: 400 });
  }
  if (!phone && !email) {
    return NextResponse.json({ success: false, error: 'contact_required' }, { status: 400 });
  }
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json({ success: false, error: 'invalid_email' }, { status: 400 });
  }

  let subject: string;
  let html: string;

  if (type === 'analysis') {
    const isExisting = data.path === 'existing';
    subject = `Yeni Randevu Talebi — ${isExisting ? 'Devam Eden Öğrenci' : 'Yeni Kayıt'} — ${name}`;
    html = wrap(
      'Yeni Randevu / Ön Görüşme Talebi',
      [
        row('Talep Türü', isExisting ? 'Devam Eden Öğrenci' : 'Yeni Kayıt'),
        row('Ad Soyad', name),
        row('Telefon', phone),
        row('E-posta', email),
        isExisting ? row('Okul / Sınıf', data.website) : row('Sınıf / Seviye', data.sector),
        !isExisting ? row('Hedef & Beklenti', data.projectDetail) : '',
        !isExisting ? row('İlgilenilen Program', data.services) : '',
      ].join(''),
      data.request
    );
  } else {
    subject = `${data.subject ? String(data.subject).slice(0, 120) : 'Yeni İletişim / Ön Kayıt Mesajı'} — ${name}`;
    html = wrap(
      'Yeni İletişim / Ön Kayıt Mesajı',
      [row('Ad Soyad', name), row('Telefon', phone), row('E-posta', email), row('Konu', data.subject)].join(''),
      data.message
    );
  }

  try {
    await transporter.sendMail({
      from: `"${site.brandName}" <${process.env.SMTP_USER ?? site.email}>`,
      to: process.env.CONTACT_TO ?? site.email,
      ...(email ? { replyTo: email } : {}),
      subject: subject.replace(/[\r\n]+/g, ' '),
      html,
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[Contact API] Mail gönderilemedi:', err instanceof Error ? err.message : err);
    return NextResponse.json({ success: false, error: 'send_failed' }, { status: 500 });
  }
}
