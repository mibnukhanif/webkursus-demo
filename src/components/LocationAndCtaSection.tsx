import React, { useState } from 'react';
import { Check, ChevronRight, Clock, Copy, MapPin } from 'lucide-react';
import { CONTACT_INFO, COURSE_IMAGES } from '../data/courseData';
import { buildWhatsAppUrl } from '../utils/courseLogic';
import { BandungMapPreview, SparkleRays, WhatsAppIcon } from './BrandMarks';

export function LocationAndCtaSection() {
  const [copied, setCopied] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    CONTACT_INFO.whatsappNumber,
    'Halo Admin Pintar Komputer! Saya ingin mendaftar kursus komputer offline. Mohon info kelas terdekat.'
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="lokasi"
      className="relative bg-gradient-to-b from-[#F1F0FC] via-[#F7F7FE] to-white pt-4 pb-14 sm:pb-16"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Card: Lokasi Kursus + Stylized Map */}
          <div className="lg:col-span-7 rounded-[26px] bg-white border border-[#E7E6F6] shadow-[0_10px_30px_rgba(20,25,74,0.06)] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            {/* Address & Schedule Column */}
            <div className="sm:col-span-5 flex flex-col justify-center gap-3.5">
              <div>
                <h2 className="flex items-center gap-2 text-[21px] font-extrabold text-[#14194A]">
                  <MapPin
                    className="w-5 h-5 text-[#3A24B8] fill-[#3A24B8]/15 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Lokasi Kursus</span>
                </h2>

                <div className="mt-3.5 space-y-3">
                  <div className="flex items-start gap-2.5 text-[14px] text-[#1D2352] font-medium leading-snug">
                    <MapPin
                      className="w-4 h-4 text-[#3A24B8] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <div>{CONTACT_INFO.addressLine1}</div>
                      <div>{CONTACT_INFO.addressLine2}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-[14px] text-[#1D2352] font-medium leading-snug">
                    <Clock
                      className="w-4 h-4 text-[#3A24B8] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <div>{CONTACT_INFO.hoursLine1}</div>
                      <div className="tabular-nums">{CONTACT_INFO.hoursLine2}</div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#3A24B8] hover:text-[#23167A] transition-colors self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8] rounded"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1CA342]" aria-hidden="true" />
                    <span className="text-[#1CA342]">Alamat berhasil disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin Alamat</span>
                  </>
                )}
              </button>
            </div>

            {/* Map Preview Column */}
            <a
              href={CONTACT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka lokasi Pintar Komputer di Google Maps"
              className="sm:col-span-7 block h-full min-h-[175px] rounded-2xl overflow-hidden transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8]"
            >
              <BandungMapPreview />
            </a>
          </div>

          {/* Right Card: Deep Royal Indigo Daftar Sekarang CTA Banner */}
          <div className="lg:col-span-5 relative rounded-[26px] bg-gradient-to-r from-[#261A82] via-[#3426A2] to-[#3628AA] shadow-[0_16px_36px_rgba(40,29,138,0.28)] overflow-hidden min-h-[196px] sm:min-h-[218px] flex items-center">
            {/* Subtle glowing depth circle behind woman */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 w-56 h-56 rounded-full bg-[#5342D6]/40 blur-2xl"
            />

            {/* Left Copy & Green WhatsApp CTA Button */}
            <div className="relative z-20 p-5 sm:p-7 max-w-[63%] sm:max-w-[63%]">
              <h2 className="text-[22px] sm:text-[29px] font-extrabold text-white leading-[1.12] tracking-[-0.015em]">
                Daftar Sekarang!
              </h2>
              <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[14.5px] font-medium text-[#E5E3FA] leading-[1.45]">
                Tingkatkan skill komputer Anda bersama Pintar Komputer
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 sm:mt-5 inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#24B84A] hover:bg-[#1EA340] text-white font-extrabold text-[13.5px] sm:text-[15px] shadow-[0_8px_22px_rgba(36,184,74,0.4)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2F2194] focus-visible:ring-white"
              >
                <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                <span>Chat WhatsApp</span>
                <ChevronRight className="w-4 h-4 stroke-[2.8]" aria-hidden="true" />
              </a>
            </div>

            {/* Right Woman Portrait Seamlessly Blended */}
            <div className="absolute right-0 bottom-0 top-0 w-[41%] sm:w-[45%] pointer-events-none select-none overflow-hidden">
              <img
                src={COURSE_IMAGES.ctaWoman}
                alt="Konsultan ramah Pintar Komputer mengajak daftar via WhatsApp"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              {/* Soft left edge gradient blend into card background */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-12 sm:w-16 bg-gradient-to-r from-[#3426A2] via-[#3426A2]/55 to-transparent"
              />
              {/* Decorative yellow 3-ray sparkle near hand */}
              <SparkleRays
                variant="three"
                className="absolute top-3 left-1 sm:top-4 sm:left-2 w-6 h-6 sm:w-8 sm:h-8 -rotate-12"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
