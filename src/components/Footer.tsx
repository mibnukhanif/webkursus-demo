import React from 'react';
import { Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/courseData';
import { buildWhatsAppUrl } from '../utils/courseLogic';
import {
  FacebookIcon,
  GoldenSwoosh,
  InstagramIcon,
  PintarKomputerLogo,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './BrandMarks';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    CONTACT_INFO.whatsappNumber,
    'Halo Pintar Komputer, saya ingin informasi kursus komputer pemula.'
  );

  const socialLinks = [
    { name: 'YouTube', href: 'https://youtube.com', icon: <YouTubeIcon className="w-5 h-5" /> },
    { name: 'Facebook', href: 'https://facebook.com', icon: <FacebookIcon className="w-5 h-5" /> },
    { name: 'Instagram', href: 'https://instagram.com', icon: <InstagramIcon className="w-5 h-5" /> },
    { name: 'TikTok', href: 'https://tiktok.com', icon: <TikTokIcon className="w-5 h-5" /> },
  ];

  return (
    <footer id="kontak" className="relative bg-[#131645] text-white overflow-hidden">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-7 sm:pt-10 sm:pb-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-0 sm:gap-8 lg:gap-0 divide-y divide-white/10 sm:divide-y-0 lg:divide-x lg:divide-white/15">
          {/* Col 1: White Logo + Handwritten Tagline */}
          <div className="lg:col-span-3 pb-6 sm:pb-0 lg:pr-6">
            <PintarKomputerLogo variant="light" />
            <div className="mt-3.5 sm:mt-4">
              <p className="font-script text-[16px] text-[#E6E5FA] leading-snug -rotate-1">
                Belajar Sekarang, Raih Masa Depan
              </p>
              <GoldenSwoosh className="w-40 h-3 -mt-0.5 opacity-95" />
            </div>
          </div>

          {/* Col 2: Kontak Kami */}
          <div className="lg:col-span-3 py-6 sm:py-0 lg:px-7">
            <h3 className="text-[16px] font-extrabold text-white tracking-tight">
              Kontak Kami
            </h3>
            <ul className="mt-3 space-y-2.5 text-[14.5px] text-[#E2E4FA]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 py-1 hover:text-[#FAD338] transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 py-1 hover:text-[#FAD338] transition-colors"
                >
                  <Mail className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Ikuti Kami */}
          <div className="lg:col-span-2 py-6 sm:py-0 lg:px-7">
            <h3 className="text-[16px] font-extrabold text-white tracking-tight">
              Ikuti Kami
            </h3>
            <div className="mt-3 flex items-center gap-2.5 sm:gap-3.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ikuti Pintar Komputer di ${social.name}`}
                  className="w-10 h-10 sm:w-auto sm:h-auto inline-flex items-center justify-center rounded-full bg-white/10 sm:bg-transparent text-white/95 hover:text-[#FAD338] transition-colors sm:p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAD338]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 4: Handwritten Motto with Golden Swoosh */}
          <div className="lg:col-span-4 pt-6 sm:pt-0 lg:pl-7 flex flex-col justify-center lg:items-center">
            <div className="lg:text-center -rotate-1 sm:-rotate-2">
              <p className="font-script font-bold text-[19px] sm:text-[21px] text-white leading-snug">
                Pintar Komputer,
                <br />
                Untuk Masa Depan yang Lebih Baik
              </p>
              <GoldenSwoosh className="w-52 sm:w-56 h-3.5 mt-0.5 lg:mx-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Indigo-Curved Copyright Bar matching reference */}
      <div className="relative pt-5">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 58"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <path
            d="M0 18C380 28 920 34 1440 0V58H0V18Z"
            fill="url(#footerWaveGrad)"
          />
          <defs>
            <linearGradient id="footerWaveGrad" x1="0" y1="28" x2="1440" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#191B57" />
              <stop offset="0.55" stopColor="#26207B" />
              <stop offset="1" stopColor="#3B29B2" />
            </linearGradient>
          </defs>
        </svg>
        <div className="relative z-10 pb-4 pt-2 text-center">
          <p className="text-[13px] font-medium text-[#DFDFFA]">
            &copy; 2026 Pintar Komputer. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
