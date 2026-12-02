import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { GRADUATE_TESTIMONIALS } from '../data/courseData';
import { getVisibleTestimonials, stepCarouselIndex } from '../utils/courseLogic';

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const total = GRADUATE_TESTIMONIALS.length;
  const visibleItems = getVisibleTestimonials(GRADUATE_TESTIMONIALS, startIndex, 3);

  const handlePrev = () => {
    setStartIndex((prev) => stepCarouselIndex(prev, -1, total));
  };

  const handleNext = () => {
    setStartIndex((prev) => stepCarouselIndex(prev, 1, total));
  };

  return (
    <section
      id="testimoni"
      className="relative bg-[#F1F0FC] pt-12 pb-14 sm:pt-14 sm:pb-16 overflow-hidden"
    >
      {/* Top curved white wave edge matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 leading-none"
      >
        <svg
          viewBox="0 0 1440 44"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-7 sm:h-9"
        >
          <path
            d="M0 0H1440V14C1120 46 320 46 0 14V0Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#14194A] tracking-[-0.02em]">
            Testimoni Lulusan
          </h2>
          <p className="mt-1.5 text-[15.5px] sm:text-[17px] font-medium text-[#2E3466]">
            Kata mereka tentang pengalaman belajar di Pintar Komputer.
          </p>
        </div>

        {/* Carousel Row: Full-width single card on mobile + bottom controls; 3 cards with flanking arrows on md+ */}
        <div className="mt-7 sm:mt-8 relative flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Testimoni sebelumnya"
            className="hidden md:inline-flex w-10 h-10 rounded-full bg-[#3926B5] hover:bg-[#2B1B94] text-white items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(57,38,181,0.32)] transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3A24B8]"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
          </button>

          <div
            data-testid="testimonials-grid"
            className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {visibleItems.map((item, idx) => (
              <article
                key={item.id}
                className={`${
                  idx === 0 ? 'flex' : 'hidden md:flex'
                } rounded-[22px] bg-white p-5 sm:p-6 shadow-[0_8px_26px_rgba(25,30,90,0.06)] border border-[#E7E6F7] items-center gap-4`}
              >
                {/* Circular Graduate Portrait */}
                <div className="shrink-0">
                  {item.avatarUrl ? (
                    <img
                      src={item.avatarUrl}
                      alt={`Foto ${item.name}, ${item.role}`}
                      referrerPolicy="no-referrer"
                      className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] rounded-full object-cover ring-2 ring-[#E8E7F8] bg-[#EEF0FA]"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      style={{ backgroundColor: item.avatarBg }}
                      className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] rounded-full ring-2 ring-[#E8E7F8] flex items-center justify-center text-[#14194A] font-extrabold text-xl"
                    >
                      {item.initials}
                    </div>
                  )}
                </div>

                {/* Quote, Name, Role, Stars */}
                <div className="min-w-0">
                  <p className="text-[13.5px] leading-[1.5] text-[#1D2352] font-medium">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-2.5">
                    <div className="text-[14px] font-extrabold text-[#14194A] leading-tight">
                      {item.name}
                    </div>
                    <div className="text-[12px] font-medium text-[#5B618A] mt-0.5">
                      {item.role}
                    </div>
                  </div>
                  <div
                    className="mt-1.5 flex items-center gap-0.5"
                    aria-label={`Rating ${item.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#F7B924] text-[#F7B924]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Testimoni berikutnya"
            className="hidden md:inline-flex w-10 h-10 rounded-full bg-[#3926B5] hover:bg-[#2B1B94] text-white items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(57,38,181,0.32)] transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3A24B8]"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Carousel Controls (thumb-friendly centered buttons + slide indicators) */}
        <div className="mt-5 flex md:hidden items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Geser ke testimoni sebelumnya"
            className="w-11 h-11 rounded-full bg-[#3926B5] active:bg-[#2B1B94] text-white inline-flex items-center justify-center shadow-[0_6px_14px_rgba(57,38,181,0.28)] transition-transform active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            {GRADUATE_TESTIMONIALS.map((t, index) => (
              <span
                key={t.id}
                className={`h-2 rounded-full transition-all duration-150 ${
                  index === startIndex
                    ? 'w-6 bg-[#3926B5]'
                    : 'w-2 bg-[#C8C4EE]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Geser ke testimoni berikutnya"
            className="w-11 h-11 rounded-full bg-[#3926B5] active:bg-[#2B1B94] text-white inline-flex items-center justify-center shadow-[0_6px_14px_rgba(57,38,181,0.28)] transition-transform active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
