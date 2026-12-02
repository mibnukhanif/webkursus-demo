import React, { useState } from 'react';
import { Monitor, Printer, Snowflake, Wifi } from 'lucide-react';
import { COURSE_IMAGES, LAB_FACILITIES, type FacilityItem } from '../data/courseData';
import { DotGrid, GoldenSwoosh } from './BrandMarks';

function FacilityIcon({ iconKey }: { iconKey: FacilityItem['iconKey'] }) {
  const cls = 'w-8 h-8 text-[#2962CC] stroke-[2]';
  switch (iconKey) {
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'printer':
      return <Printer className={cls} aria-hidden="true" />;
    case 'ac':
      return <Snowflake className={cls} aria-hidden="true" />;
  }
}

export function FacilitiesSection() {
  const [selectedFacilityId, setSelectedFacilityId] = useState<string | null>(null);
  const selectedFacility = LAB_FACILITIES.find((f) => f.id === selectedFacilityId);

  return (
    <section id="fasilitas" className="relative bg-white py-10 sm:py-14 overflow-hidden">
      {/* Right-side sweeping purple/indigo organic S-curve wave matching reference, positioned safely below heading text */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 280"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none hidden lg:block absolute right-0 bottom-0 w-[34%] max-w-[440px] h-[56%]"
      >
        <path
          d="M110 280C125 180 215 112 318 68C384 40 436 16 480 0V280H110Z"
          fill="url(#facWaveGrad)"
        />
        <defs>
          <linearGradient id="facWaveGrad" x1="120" y1="260" x2="480" y2="20" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6351DC" />
            <stop offset="0.55" stopColor="#4632C8" />
            <stop offset="1" stopColor="#3220AC" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Computer Lab Photo with Wall Title Overlay */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] overflow-hidden shadow-[0_18px_42px_rgba(20,25,74,0.14)] border-4 border-white bg-[#E8ECFA] aspect-[16/10]">
              <img
                src={COURSE_IMAGES.computerLab}
                alt="Ruang Lab Komputer Modern dan Nyaman Pintar Komputer dengan deretan komputer dan kursi ergonomis"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Soft subtle top highlight so wall lettering stays super crisp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-white/75 via-white/35 to-transparent"
              />
              {/* Angled Wall Typography matching reference */}
              <div className="pointer-events-none absolute top-[6%] inset-x-0 flex flex-col items-center text-center">
                <div className="-rotate-4">
                  <div className="font-script font-bold text-[#1D2B82] text-[18px] sm:text-[29px] leading-[1.06] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
                    Lab Komputer
                  </div>
                  <div className="font-script font-bold text-[#1D2B82] text-[18px] sm:text-[29px] leading-[1.06] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
                    Modern &amp; Nyaman
                  </div>
                  <GoldenSwoosh className="w-32 sm:w-52 h-3 sm:h-4 mx-auto -mt-0.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Badge, Heading, Subtitle, and 4 Feature Icon Cards */}
          <div className="lg:col-span-6 relative">
            {/* Decorative 4x4 Golden Dot Grid on Top-Right */}
            <DotGrid
              rows={4}
              cols={4}
              color="#F6C422"
              className="hidden sm:grid absolute top-1 right-0"
            />

            {/* Golden-Yellow Fasilitas Lengkap Pill */}
            <div className="inline-flex items-center px-4 sm:px-5 py-1.5 rounded-full bg-gradient-to-r from-[#FAD338] to-[#F4BC1C] text-[#14194A] font-extrabold text-[13.5px] sm:text-[14.5px] shadow-[0_4px_12px_rgba(244,188,28,0.28)]">
              Fasilitas Lengkap
            </div>

            <h2 className="mt-3 sm:mt-3.5 text-[26px] sm:text-[36px] font-extrabold text-[#14194A] leading-[1.16] tracking-[-0.02em] max-w-md text-balance">
              Lab Komputer Modern dan Nyaman
            </h2>

            <p className="mt-2 sm:mt-2.5 text-[14.5px] sm:text-[16.5px] font-medium text-[#2A3060] leading-relaxed max-w-md">
              Belajar dengan fasilitas terbaik untuk mendukung proses belajar Anda.
            </p>

            {/* 4 Facility Feature Cards */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {LAB_FACILITIES.map((facility) => {
                const isSelected = selectedFacilityId === facility.id;
                return (
                  <button
                    key={facility.id}
                    type="button"
                    onClick={() =>
                      setSelectedFacilityId((prev) =>
                        prev === facility.id ? null : facility.id
                      )
                    }
                    aria-pressed={isSelected}
                    className={`group rounded-[20px] bg-white px-3 py-4 text-center flex flex-col items-center justify-center gap-2.5 shadow-[0_10px_26px_rgba(25,30,90,0.08)] border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8] ${
                      isSelected
                        ? 'border-[#3A24B8] -translate-y-0.5 ring-2 ring-[#3A24B8]/15'
                        : 'border-[#ECEBF8] hover:border-[#C5C0EE] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF4FF] flex items-center justify-center group-hover:bg-[#E1ECFF] transition-colors">
                      <FacilityIcon iconKey={facility.iconKey} />
                    </div>
                    <span className="text-[13px] font-extrabold text-[#14194A] leading-[1.28]">
                      {facility.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quiet interactive facility detail note when a user clicks a card */}
            {selectedFacility && (
              <div
                role="status"
                className="mt-3.5 rounded-2xl bg-[#F4F3FD] border border-[#DFDCF6] px-4 py-2.5 text-[13.5px] font-medium text-[#1E245A]"
              >
                <span className="font-bold text-[#3A24B8]">
                  {selectedFacility.label}:
                </span>{' '}
                {selectedFacility.detail}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
