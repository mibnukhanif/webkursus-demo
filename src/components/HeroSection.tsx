import React from 'react';
import { Check, ChevronRight, GraduationCap, Laptop } from 'lucide-react';
import { COURSE_IMAGES, HERO_BENEFITS } from '../data/courseData';
import { DotGrid, GoldenSwoosh, SparkleRays } from './BrandMarks';

interface HeroSectionProps {
  onOpenRegistration: () => void;
}

export function HeroSection({ onOpenRegistration }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F9F9FE] to-[#EEEBF9] pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      {/* Subtle decorative lavender ambient swoosh on top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 w-[520px] h-[520px] rounded-full bg-[#E6E3FA]/70 blur-3xl"
      />

      <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-6 items-center">
          {/* Left Column: Core Proposition & CTA */}
          <div className="lg:col-span-5 relative z-20">
            {/* Decorative lavender dot grid near top-right of left column */}
            <DotGrid
              rows={3}
              cols={4}
              color="#CBC8EC"
              className="hidden sm:grid absolute top-0 right-2 lg:-right-4"
            />

            {/* Golden-yellow Kursus Komputer Offline badge */}
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FAD338] to-[#F5BE1D] text-[#14194A] font-bold text-[13px] sm:text-[15px] shadow-[0_4px_14px_rgba(245,190,29,0.28)]">
              <Laptop className="w-4 h-4 stroke-[2.3]" aria-hidden="true" />
              <span>Kursus Komputer Offline</span>
            </div>

            {/* Giant 2-tone Brand Headline */}
            <h1 className="mt-3.5 sm:mt-4 text-[36px] sm:text-[52px] xl:text-[56px] font-extrabold leading-[1.06] tracking-[-0.025em] text-balance">
              <span className="text-[#13184B]">Pintar </span>
              <span className="text-[#3A24B8]">Komputer</span>
            </h1>

            {/* 2-tone Subheadline matching reference */}
            <p className="mt-3 sm:mt-3.5 text-[20px] sm:text-[26px] xl:text-[28px] font-extrabold leading-[1.26] tracking-[-0.015em] text-[#14194A]">
              Belajar Komputer Jadi{' '}
              <span className="text-[#3A24B8]">Mudah,</span>
              <br />
              Praktis dan{' '}
              <span className="text-[#3A24B8] relative inline-block">
                Menyenangkan!
                <GoldenSwoosh className="w-36 sm:w-44 h-3.5 sm:h-4 -mt-1 ml-0.5 sm:ml-1" />
              </span>
            </p>

            {/* 4 Benefit Checkmarks */}
            <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5">
              {HERO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2.5 sm:gap-3 text-[14.5px] sm:text-[16.5px] font-semibold text-[#181D4E]"
                >
                  <span
                    className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] rounded-full bg-[#432CC2] text-white inline-flex items-center justify-center shrink-0 shadow-xs"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Primary Golden-Yellow Registration CTA */}
            <div className="mt-6 sm:mt-7">
              <button
                type="button"
                onClick={onOpenRegistration}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3.5 pl-6 pr-3 py-3 rounded-full bg-gradient-to-r from-[#FBD43A] via-[#F7C523] to-[#F3B714] hover:from-[#F6CB25] hover:to-[#E6A90B] text-[#14194A] font-extrabold text-[15.5px] sm:text-[17px] shadow-[0_12px_26px_rgba(244,186,22,0.42)] transition-all duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3A24B8]"
              >
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[#14194A] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">Daftar Kelas Sekarang</span>
                <span
                  className="w-7 h-7 rounded-full bg-[#14194A] text-white inline-flex items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                  aria-hidden="true"
                >
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Curved Organic Classroom Photo + Sweeping Purple Wave + Handwritten Corner Badge */}
          <div className="lg:col-span-7 relative px-1 sm:px-0">
            {/* Layered organic lavender & royal indigo sweeping wave hugging bottom-left and right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 720 520"
              fill="none"
              className="pointer-events-none absolute -bottom-3 -left-1.5 sm:-bottom-5 sm:-left-6 lg:-bottom-6 lg:-left-8 w-[calc(100%+12px)] sm:w-[calc(100%+32px)] lg:w-[calc(100%+48px)] h-[calc(100%+12px)] sm:h-[calc(100%+24px)]"
              preserveAspectRatio="none"
            >
              <path
                d="M120 70C38 155 8 295 26 425C36 490 105 512 225 505C410 494 585 508 665 478C715 459 720 390 715 290C710 190 675 75 565 45C420 6 205 -18 120 70Z"
                fill="url(#heroWaveGrad)"
              />
              <defs>
                <linearGradient id="heroWaveGrad" x1="20" y1="490" x2="700" y2="110" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6D5CE4" />
                  <stop offset="0.52" stopColor="#4632C8" />
                  <stop offset="1" stopColor="#2F1EA3" />
                </linearGradient>
              </defs>
            </svg>

            {/* Main Hero Classroom Image Frame */}
            <div className="relative rounded-tl-[64px] sm:rounded-tl-[130px] lg:rounded-tl-[155px] rounded-tr-[26px] sm:rounded-tr-[34px] rounded-bl-[26px] sm:rounded-bl-[38px] rounded-br-[56px] sm:rounded-br-[96px] overflow-hidden shadow-[0_18px_42px_rgba(45,32,145,0.2)] border-[3px] sm:border-[4px] border-white bg-[#E9E7F8] aspect-[4/3]">
              <img
                src={COURSE_IMAGES.heroClassroom}
                alt="Instruktur Pintar Komputer membimbing peserta pemula secara langsung di depan monitor komputer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />

              {/* Subtle bottom indigo tint harmonizing into purple wave */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-16 bg-gradient-to-t from-[#2F1FA6]/28 to-transparent"
              />

              {/* Yellow Sparkle Doodle Accent */}
              <SparkleRays
                variant="three"
                className="hidden sm:block absolute top-[11%] left-[44%] w-9 h-9 -rotate-12 drop-shadow-xs"
              />

              {/* Top-Right Handwritten Corner Card: Upgrade Skill Untuk Masa Depan Lebih Baik */}
              <div className="absolute top-0 right-0 bg-gradient-to-bl from-[#F4F3FC] via-[#ECEAFB] to-[#E6E4FA]/95 pl-4 pr-3 pt-2.5 pb-3 sm:pl-8 sm:pr-5 sm:pt-4 sm:pb-5 rounded-bl-[38px] sm:rounded-bl-[66px] shadow-[0_8px_24px_rgba(32,25,95,0.12)] border-b border-l border-white/85">
                <div className="font-script font-bold text-[#252473] text-center leading-[1.1] -rotate-6 text-[11.5px] sm:text-[18px] lg:text-[19px]">
                  <div>Upgrade Skill</div>
                  <div>Untuk Masa Depan</div>
                  <div>Lebih Baik</div>
                  <GoldenSwoosh className="w-20 sm:w-32 h-2.5 sm:h-3.5 mx-auto mt-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Bottom White Organic Wave Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14"
        >
          <path
            d="M0 32C280 78 580 -8 960 28C1180 49 1340 44 1440 24V72H0V32Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
