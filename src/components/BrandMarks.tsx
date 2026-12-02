import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function PintarKomputerLogo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light';
  const laptopStroke = isLight ? '#FFFFFF' : '#181E54';
  const laptopFill = isLight ? '#131645' : '#FFFFFF';
  const capFill = isLight ? '#F8C92C' : '#181E54';
  const textColor = isLight ? 'text-white' : 'text-[#141A4D]';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-2.5 shrink-0 ${className}`}>
      <svg
        width="46"
        height="40"
        viewBox="0 0 56 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 w-9 h-8 sm:w-[46px] sm:h-[40px]"
      >
        {/* Laptop screen */}
        <rect
          x="7"
          y="12"
          width="36"
          height="24"
          rx="3.5"
          fill={laptopFill}
          stroke={laptopStroke}
          strokeWidth="3.2"
        />
        {/* Screen inner accent wave */}
        <path
          d="M11 31C16 26 24 23 39 20"
          stroke={isLight ? '#818CF8' : '#3A24B8'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Laptop base */}
        <path
          d="M3 37.5H47C47.8 37.5 48.2 38.5 47.6 39.1L45.4 41.2C44.7 41.9 43.7 42.3 42.7 42.3H7.3C6.3 42.3 5.3 41.9 4.6 41.2L2.4 39.1C1.8 38.5 2.2 37.5 3 37.5Z"
          fill={laptopStroke}
        />
        {/* Graduation cap (mortarboard) perched on top right */}
        <path
          d="M37 4L52 10.2L37 16.4L22 10.2L37 4Z"
          fill={capFill}
          stroke={isLight ? '#131645' : '#FFFFFF'}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M28.5 13.5V18.8C28.5 19.6 32.3 21.3 37 21.3C41.7 21.3 45.5 19.6 45.5 18.8V13.5L37 17L28.5 13.5Z"
          fill={capFill}
        />
        {/* Tassel */}
        <path
          d="M49.5 11.2V19.5"
          stroke={capFill}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="49.5" cy="20.3" r="1.8" fill={capFill} />
      </svg>

      <div className={`flex flex-col leading-[1.03] font-extrabold tracking-tight ${textColor}`}>
        <span className="text-[16px] sm:text-[19px]">Pintar</span>
        <span className="text-[16px] sm:text-[19px]">Komputer</span>
      </div>
    </div>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2.25C6.62 2.25 2.25 6.62 2.25 12C2.25 13.86 2.77 15.6 3.68 17.08L2.4 21.6L7.07 20.35C8.5 21.2 10.19 21.75 12 21.75C17.38 21.75 21.75 17.38 21.75 12C21.75 6.62 17.38 2.25 12 2.25Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.15 7.95C8.92 7.43 8.67 7.42 8.45 7.41C8.27 7.4 8.06 7.4 7.85 7.4C7.64 7.4 7.3 7.48 7.01 7.79C6.72 8.11 5.91 8.87 5.91 10.42C5.91 11.97 7.04 13.47 7.2 13.68C7.36 13.89 9.38 17.16 12.57 18.42C15.22 19.47 15.76 19.26 16.34 19.2C16.92 19.15 18.21 18.44 18.47 17.7C18.73 16.96 18.73 16.33 18.65 16.2C18.57 16.07 18.36 15.99 18.04 15.83C17.73 15.67 16.17 14.91 15.88 14.8C15.59 14.7 15.38 14.65 15.17 14.96C14.96 15.28 14.36 15.99 14.18 16.2C14 16.41 13.81 16.44 13.5 16.28C13.18 16.12 12.16 15.79 10.96 14.72C10.02 13.88 9.39 12.84 9.21 12.53C9.03 12.21 9.19 12.04 9.35 11.88C9.49 11.74 9.66 11.51 9.82 11.33C9.98 11.15 10.03 11.02 10.14 10.81C10.24 10.6 10.19 10.41 10.11 10.26C10.03 10.1 9.42 8.55 9.15 7.95Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GoldenSwoosh({ className = 'w-32 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 22"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 17.5C50 4.5 120 2.5 176 7.5"
        stroke="#F7C220"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkleRays({
  variant = 'two',
  className = 'w-8 h-8',
}: {
  variant?: 'two' | 'three';
  className?: string;
}) {
  if (variant === 'three') {
    return (
      <svg
        viewBox="0 0 42 42"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path d="M10 26L4 12" stroke="#F7C422" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M21 20L21 5" stroke="#F7C422" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M30 27L38 17" stroke="#F7C422" strokeWidth="4.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 24L4 15" stroke="#F7C422" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M21 20L19 6" stroke="#F7C422" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

export function DotGrid({
  rows = 3,
  cols = 4,
  color = '#C5C1EB',
  className = '',
}: {
  rows?: number;
  cols?: number;
  color?: string;
  className?: string;
}) {
  return (
    <div
      className={`grid gap-2.5 pointer-events-none select-none ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full block"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}

/* ---------------- Program Card App Icon Clusters ---------------- */

export function OfficeAppIcons() {
  return (
    <div className="flex items-center gap-2.5" aria-hidden="true">
      {/* Word W */}
      <div className="relative w-11 h-11 rounded-lg bg-gradient-to-br from-[#2B7CD3] to-[#185ABD] shadow-sm flex items-center justify-center">
        <div className="absolute right-0.5 inset-y-1.5 w-3.5 rounded-r bg-[#41A5EE]/35" />
        <span className="relative text-white font-extrabold text-xl tracking-tight">W</span>
      </div>
      {/* Excel X */}
      <div className="relative w-11 h-11 rounded-lg bg-gradient-to-br from-[#21A366] to-[#107C41] shadow-sm flex items-center justify-center">
        <div className="absolute right-0.5 inset-y-1.5 w-3.5 rounded-r bg-[#33C481]/35" />
        <span className="relative text-white font-extrabold text-xl tracking-tight">X</span>
      </div>
      {/* PowerPoint P */}
      <div className="relative w-11 h-11 rounded-lg bg-gradient-to-br from-[#EB6C4D] to-[#C43E1C] shadow-sm flex items-center justify-center">
        <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-[#F59E85]/35" />
        <span className="relative text-white font-extrabold text-xl tracking-tight">P</span>
      </div>
    </div>
  );
}

export function DesignAppIcons() {
  return (
    <div className="flex items-center gap-2" aria-hidden="true">
      {/* Photoshop Ps */}
      <div className="w-11 h-11 rounded-lg bg-[#001E36] border-2 border-[#31A8FF] shadow-sm flex items-center justify-center">
        <span className="text-[#31A8FF] font-extrabold text-[19px] tracking-tight">Ps</span>
      </div>
      {/* Illustrator Ai */}
      <div className="w-11 h-11 rounded-lg bg-[#330000] border-2 border-[#FF9A00] shadow-sm flex items-center justify-center">
        <span className="text-[#FF9A00] font-extrabold text-[19px] tracking-tight">Ai</span>
      </div>
      {/* CorelDRAW-inspired colorful balloon + stylus */}
      <svg width="46" height="44" viewBox="0 0 48 46" fill="none" className="shrink-0">
        {/* Hot air balloon */}
        <ellipse cx="18" cy="18" rx="12" ry="14" fill="url(#corelGrad)" />
        <path d="M18 4C13.5 9 13.5 27 18 32" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.8" />
        <path d="M18 4C22.5 9 22.5 27 18 32" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.8" />
        <rect x="14.5" y="34" width="7" height="5" rx="1.2" fill="#D97706" />
        <path d="M15 31L16 34M21 31L20 34" stroke="#78350F" strokeWidth="1.2" />
        {/* Stylus pen */}
        <path d="M43 13L31 35L28 38L30 33L40 11L43 13Z" fill="#7C5233" />
        <path d="M40 11L43 13L44.5 10L41.5 8L40 11Z" fill="#D97706" />
        <defs>
          <linearGradient id="corelGrad" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22C55E" />
            <stop offset="0.4" stopColor="#06B6D4" />
            <stop offset="0.72" stopColor="#F59E0B" />
            <stop offset="1" stopColor="#EF4444" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function InternetAppIcon() {
  return (
    <div className="flex items-center" aria-hidden="true">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="19" fill="#E0F2FE" stroke="#1D70B8" strokeWidth="2.4" />
        <ellipse cx="24" cy="24" rx="9.5" ry="19" stroke="#1D70B8" strokeWidth="2.2" />
        <path d="M5.5 24H42.5" stroke="#1D70B8" strokeWidth="2.2" />
        <path d="M9 14.5C13.5 16.5 18.5 17.5 24 17.5C29.5 17.5 34.5 16.5 39 14.5" stroke="#1D70B8" strokeWidth="2" />
        <path d="M9 33.5C13.5 31.5 18.5 30.5 24 30.5C29.5 30.5 34.5 31.5 39 33.5" stroke="#1D70B8" strokeWidth="2" />
      </svg>
    </div>
  );
}

/* ---------------- Program Card Device Mockup Visuals ---------------- */

export function OfficeLaptopVisual() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      className="w-full max-w-[165px] h-auto drop-shadow-[0_10px_14px_rgba(20,25,74,0.16)]"
      aria-hidden="true"
    >
      {/* Shadow */}
      <ellipse cx="92" cy="126" rx="68" ry="9" fill="#1E3A8A" fillOpacity="0.14" />
      {/* Screen lid angled */}
      <path d="M22 24L118 14L130 84L36 96L22 24Z" fill="#1F2937" stroke="#CBD5E1" strokeWidth="2" />
      {/* Blue display */}
      <path d="M27 28L114 19L125 80L40 91L27 28Z" fill="url(#officeScreen)" />
      {/* Decorative highlight waves on screen */}
      <path d="M35 76C58 58 88 50 120 42L125 80L40 91L35 76Z" fill="#3B82F6" fillOpacity="0.4" />
      {/* Mini Pintar Komputer badge on screen */}
      <text
        x="75"
        y="55"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="800"
        transform="rotate(-7 75 55)"
      >
        Pintar
      </text>
      <text
        x="77"
        y="67"
        textAnchor="middle"
        fill="#DBEAFE"
        fontSize="9"
        fontWeight="700"
        transform="rotate(-7 77 67)"
      >
        Komputer
      </text>
      {/* Keyboard base */}
      <path d="M36 96L130 84L168 106L74 123L36 96Z" fill="url(#laptopSilver)" stroke="#94A3B8" strokeWidth="1.5" />
      {/* Keyboard keys block */}
      <path d="M51 99L124 89L148 103L76 114L51 99Z" fill="#334155" fillOpacity="0.85" />
      {/* Trackpad */}
      <path d="M98 112L121 108L128 113L105 117L98 112Z" fill="#94A3B8" />
      {/* Front lip */}
      <path d="M36 96L74 123L74 127L35 100L36 96Z" fill="#94A3B8" />
      <path d="M74 123L168 106L168 110L74 127L74 123Z" fill="#64748B" />
      <defs>
        <linearGradient id="officeScreen" x1="27" y1="20" x2="122" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="laptopSilver" x1="40" y1="88" x2="164" y2="115" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F1F5F9" />
          <stop offset="1" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DesignMonitorVisual() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      className="w-full max-w-[165px] h-auto drop-shadow-[0_10px_14px_rgba(180,100,20,0.16)]"
      aria-hidden="true"
    >
      {/* Shadow */}
      <ellipse cx="90" cy="126" rx="52" ry="8" fill="#78350F" fillOpacity="0.14" />
      {/* Monitor stand */}
      <path d="M80 96H100L106 118H74L80 96Z" fill="#334155" />
      <ellipse cx="90" cy="119" rx="28" ry="5.5" fill="#1E293B" />
      {/* Monitor body */}
      <rect x="20" y="18" width="140" height="86" rx="9" fill="#111827" stroke="#374151" strokeWidth="2.5" />
      {/* Colorful graphic design screen */}
      <rect x="27" y="25" width="126" height="68" rx="4" fill="url(#designBg)" />
      {/* Abstract vibrant creative curves */}
      <path d="M27 72C52 38 78 88 108 42C125 18 140 48 153 34V93H27V72Z" fill="url(#designWave1)" />
      <path d="M27 84C56 54 90 95 124 55C138 38 148 56 153 50V93H27V84Z" fill="url(#designWave2)" fillOpacity="0.88" />
      {/* Floating geometric UI swatches */}
      <circle cx="52" cy="45" r="9" fill="#FDE047" />
      <rect x="68" y="39" width="22" height="12" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="122" cy="54" r="12" fill="#EC4899" fillOpacity="0.85" />
      {/* Chin indicator */}
      <circle cx="90" cy="98.5" r="2" fill="#9CA3AF" />
      <defs>
        <linearGradient id="designBg" x1="27" y1="25" x2="153" y2="93" gradientUnits="userSpaceOnUse">
          <stop stopColor="#312E81" />
          <stop offset="0.5" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#DB2777" />
        </linearGradient>
        <linearGradient id="designWave1" x1="27" y1="40" x2="153" y2="93" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="0.5" stopColor="#F43F5E" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="designWave2" x1="27" y1="55" x2="153" y2="93" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FACC15" />
          <stop offset="1" stopColor="#EF4444" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function InternetLaptopVisual() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      className="w-full max-w-[165px] h-auto drop-shadow-[0_10px_14px_rgba(16,100,60,0.16)]"
      aria-hidden="true"
    >
      {/* Shadow */}
      <ellipse cx="92" cy="126" rx="68" ry="9" fill="#065F46" fillOpacity="0.14" />
      {/* Screen lid */}
      <path d="M22 22L120 14L130 85L36 96L22 22Z" fill="#0F172A" stroke="#334155" strokeWidth="2" />
      {/* Deep blue network screen */}
      <path d="M27 26L116 19L125 81L40 91L27 26Z" fill="url(#netScreen)" />
      {/* Glowing wireframe globe on screen */}
      <g transform="translate(76, 55) rotate(-5)">
        <circle cx="0" cy="0" r="22" stroke="#E0F2FE" strokeWidth="1.8" fill="#38BDF8" fillOpacity="0.22" />
        <ellipse cx="0" cy="0" rx="10" ry="22" stroke="#BAE6FD" strokeWidth="1.4" />
        <line x1="-22" y1="0" x2="22" y2="0" stroke="#BAE6FD" strokeWidth="1.4" />
        <path d="M-18 -10C-8 -6 8 -6 18 -10" stroke="#BAE6FD" strokeWidth="1.3" />
        <path d="M-18 10C-8 6 8 6 18 10" stroke="#BAE6FD" strokeWidth="1.3" />
      </g>
      {/* Dark keyboard base */}
      <path d="M36 96L130 85L168 107L74 123L36 96Z" fill="url(#darkLaptopBase)" stroke="#475569" strokeWidth="1.4" />
      <path d="M51 99L124 90L148 104L76 114L51 99Z" fill="#1E293B" />
      <path d="M98 112L121 108L128 113L105 117L98 112Z" fill="#64748B" />
      <path d="M36 96L74 123L74 127L35 100L36 96Z" fill="#475569" />
      <path d="M74 123L168 107L168 111L74 127L74 123Z" fill="#334155" />
      <defs>
        <linearGradient id="netScreen" x1="27" y1="20" x2="124" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="darkLaptopBase" x1="40" y1="88" x2="164" y2="115" gradientUnits="userSpaceOnUse">
          <stop stopColor="#CBD5E1" />
          <stop offset="1" stopColor="#94A3B8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------------- Stylized Bandung Map Preview ---------------- */

export function BandungMapPreview() {
  return (
    <div className="relative w-full h-full min-h-[168px] rounded-2xl overflow-hidden border border-[#E6E8F4] bg-[#F5F4EC]">
      <svg
        viewBox="0 0 360 190"
        fill="none"
        className="w-full h-full object-cover"
        aria-label="Peta lokasi Pintar Komputer di Jl. Pendidikan No. 123, Sukamaju, Bandung"
      >
        {/* Base terrain */}
        <rect width="360" height="190" fill="#F5F3EA" />
        {/* Green parks & residential zones */}
        <path d="M0 0H110L90 55L0 40V0Z" fill="#D4ECC9" />
        <path d="M210 0H360V65L255 48L210 0Z" fill="#D8EFCF" />
        <path d="M235 125L360 108V190H210L235 125Z" fill="#D5EDCA" />
        <path d="M0 135L82 145L65 190H0V135Z" fill="#E3F2D8" />
        {/* Subtle river */}
        <path
          d="M148 0C156 42 135 76 160 112C178 138 172 165 186 190"
          stroke="#C8E4F8"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Secondary streets */}
        <path d="M0 64L360 44" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M0 118L360 140" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M62 0L98 190" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M196 0L164 190" stroke="#FFFFFF" strokeWidth="5.5" />
        <path d="M294 0L262 190" stroke="#FFFFFF" strokeWidth="6" />
        {/* Main arterial yellow-tinted roads */}
        <path d="M-10 154L126 92L365 78" stroke="#FCE7A2" strokeWidth="9" />
        <path d="M-10 154L126 92L365 78" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M116 -5L142 195" stroke="#FCE7A2" strokeWidth="8.5" />
        <path d="M116 -5L142 195" stroke="#FFFFFF" strokeWidth="3.5" />
        {/* Subtle urban blocks */}
        <rect x="16" y="76" width="32" height="24" rx="3" fill="#EAE7DC" />
        <rect x="206" y="88" width="44" height="28" rx="3" fill="#EAE7DC" />
        <rect x="288" y="42" width="42" height="24" rx="3" fill="#EAE7DC" />
        {/* Street labels */}
        <text x="150" y="74" fill="#8C91A8" fontSize="8" fontWeight="600">
          Jl. Pendidikan
        </text>
        <text x="20" y="114" fill="#9AA0B4" fontSize="7.5" fontWeight="600">
          Kec. Sukamaju
        </text>
      </svg>

      {/* Center Location Pin + White Badge matching reference */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex items-center gap-2 -mt-2">
          <div className="relative flex items-center justify-center drop-shadow-md">
            <svg width="32" height="40" viewBox="0 0 32 40" fill="none">
              <path
                d="M16 1C7.716 1 1 7.716 1 16C1 26.5 16 39 16 39C16 39 31 26.5 31 16C31 7.716 24.284 1 16 1Z"
                fill="#EA3838"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <circle cx="16" cy="15.5" r="5.5" fill="#FFFFFF" />
            </svg>
          </div>
          <span className="bg-white/95 text-[#14194A] font-bold text-sm px-3.5 py-1.5 rounded-full shadow-md border border-[#E2E6F3] whitespace-nowrap">
            Pintar Komputer
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Footer Social Icons ---------------- */

export function YouTubeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3.01 3.01 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.01 3.01 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3.01 3.01 0 0 0 2.12-2.13C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.6V8.4L15.9 12l-6.3 3.6Z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.048.87.14V9.4a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.8a8.28 8.28 0 0 0 4.77 1.52V6.87a4.9 4.9 0 0 1-1-.18Z" />
    </svg>
  );
}
