"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { Mail, MapPin, Phone, Instagram } from "lucide-react";
import { site } from "@/config/site";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

// ── TextHoverEffect ───────────────────────────────────────────────────────────
function TextHoverEffect({ text }: { text: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPos, setMaskPos] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (!svgRef.current || !hovered) return;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const x = ((cursor.x - rect.left) / rect.width) * 100;
    const y = ((cursor.y - rect.top) / rect.height) * 100;
    setMaskPos({ cx: `${x}%`, cy: `${y}%` });
  }, [cursor, hovered]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      viewBox="0 0 800 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className="select-none cursor-default"
    >
      <defs>
        {/* Base gradient */}
        <linearGradient id="footer-text-grad-base" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A03500" />
          <stop offset="50%" stopColor="#E35205" />
          <stop offset="100%" stopColor="#A03500" />
        </linearGradient>

        {/* Hover gradient */}
        <linearGradient id="footer-text-grad-hover" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E35205" />
          <stop offset="40%" stopColor="#FF9E7F" />
          <stop offset="100%" stopColor="#A03500" />
        </linearGradient>

        {/* Radial mask for hover reveal */}
        <radialGradient
          id="footer-reveal-mask"
          cx={maskPos.cx}
          cy={maskPos.cy}
          r="30%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>

        <mask id="footer-mask">
          <rect width="100%" height="100%" fill={`url(#footer-reveal-mask)`} />
        </mask>
      </defs>

      {/* Stroke-only base layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="none"
        stroke="url(#footer-text-grad-base)"
        strokeWidth="1"
        style={{ fontFamily: "inherit", opacity: hovered ? 0.4 : 0.25, transition: "opacity 0.4s ease" }}
      >
        {text}
      </text>

      {/* Hover-revealed filled layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="url(#footer-text-grad-hover)"
        stroke="url(#footer-text-grad-hover)"
        strokeWidth="0.5"
        mask="url(#footer-mask)"
        style={{ fontFamily: "inherit", opacity: hovered ? 1 : 0, transition: "opacity 0.3s ease" }}
      >
        {text}
      </text>
    </svg>
  );
}

// ── HoverFooter ───────────────────────────────────────────────────────────────
export default function HoverFooter() {
  const nt = useTranslations("Navbar");
  const ft = useTranslations("Footer");

  const navLinks = [
    { name: nt("about"), href: "/about" },
    { name: nt("services"), href: "/services" },
    { name: nt("guidance"), href: "/rehberlik" },
    { name: nt("references"), href: "/references" },
    { name: nt("blog"), href: "/blog" },
    { name: nt("contact"), href: "/contact" },
  ];

  const programLinks = [
    { name: "LGS Hazırlık (8. Sınıf)", href: "/services/8-sinif" },
    { name: "YKS Hazırlık (12. Sınıf)", href: "/services/12-sinif" },
    { name: "Mezun Programı", href: "/services/mezun" },
    { name: "Birebir Özel Ders", href: "/services/ozel-ders" },
    { name: "Deneme Kulübü", href: "/services/deneme-kulubu" },
  ];

  const legalLinks = [
    { name: "KVKK Aydınlatma Metni", href: "/kvkk-aydinlatma-metni" },
    { name: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
    { name: "Çerez Politikası", href: "/cerez-politikasi" },
  ];

  const socialLinks: { icon: React.ReactNode; href: string; label: string }[] = [
    { icon: <Instagram className="w-4 h-4" />, href: site.instagram, label: "Instagram" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-black/5 dark:border-white/5 bg-transparent">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#E35205]/10 rounded-full blob-soft" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-16 border-b border-black/5 dark:border-white/5">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-block pointer-events-auto">
              <Image
                src="/logos/Sevinc-Koleji-Logo.png"
                alt="Florya Sevinç VIP Dershanesi"
                width={180}
                height={60}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-500 dark:text-white/30 leading-relaxed max-w-xs">
              {ft('brand_tagline')}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-black/8 dark:border-white/8 bg-black/[0.03] dark:bg-white/[0.03] flex items-center justify-center text-slate-400 dark:text-white/30 hover:text-[#E35205] hover:border-[#E35205]/40 transition-all pointer-events-auto"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">{ft('pages')}</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5 group pointer-events-auto"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">Programlar</p>
            <ul className="space-y-3">
              {programLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">{ft('contact')}</p>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors group pointer-events-auto min-w-0">
                  <Mail className="w-4 h-4 text-[#E35205] shrink-0" />
                  <span className="min-w-0">{site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneE164}`} className="flex items-center gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto">
                  <Phone className="w-4 h-4 text-[#E35205] shrink-0" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-500 dark:text-white/40">
                <MapPin className="w-4 h-4 text-[#E35205] shrink-0 mt-0.5" />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  {site.address.full}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* TextHoverEffect */}
        <div className="py-8 -mx-6 px-6 overflow-hidden">
          <TextHoverEffect text="FLORYA SEVİNÇ VİP" />
        </div>

        {/* Legal / corporate info */}
        <div className="pt-6 pb-6 border-t border-black/5 dark:border-white/5 grid gap-4 md:grid-cols-2 text-xs leading-relaxed text-slate-500 dark:text-white/35">
          <div>
            <p>
              <span className="font-semibold text-slate-600 dark:text-white/55">Yasal Unvan:</span> {site.legalName}
            </p>
            <p>
              <a
                href={site.abdPageUrl}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-2 hover:text-[#E35205] transition-colors"
              >
                {site.parentOrganization.name}
              </a>{" "}
              bünyesinde faaliyet gösteren bir özel öğretim kursudur.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end md:items-start">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-[#E35205] transition-colors underline-offset-2 hover:underline">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 pb-24 xl:pb-0 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-slate-400 dark:text-white/30">
            © {new Date().getFullYear()} {site.legalName}. {ft('rights_suffix')}
          </p>
          <p className="text-xs text-slate-400 dark:text-white/30">
            {ft('tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}
