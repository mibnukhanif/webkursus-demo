import React from 'react';
import { ChevronRight } from 'lucide-react';
import { COURSE_PROGRAMS, type CourseProgram, type ProgramId } from '../data/courseData';
import {
  DesignAppIcons,
  DesignMonitorVisual,
  InternetAppIcon,
  InternetLaptopVisual,
  OfficeAppIcons,
  OfficeLaptopVisual,
  SparkleRays,
} from './BrandMarks';

interface ProgramsSectionProps {
  onSelectProgram: (programId: ProgramId) => void;
}

const CARD_THEMES: Record<CourseProgram['cardTheme'], string> = {
  blue: 'bg-gradient-to-br from-[#E6F0FD] via-[#EEF5FE] to-[#F5F9FF] border-[#DCE9FC]',
  amber: 'bg-gradient-to-br from-[#FCF2DC] via-[#FEF6E6] to-[#FFFBF2] border-[#F8E7C2]',
  mint: 'bg-gradient-to-br from-[#E4F7EC] via-[#EDFBF2] to-[#F5FDF8] border-[#D3F0DF]',
};

function ProgramVisual({ id }: { id: ProgramId }) {
  if (id === 'microsoft-office') return <OfficeLaptopVisual />;
  if (id === 'desain-grafis') return <DesignMonitorVisual />;
  return <InternetLaptopVisual />;
}

function ProgramIcons({ id }: { id: ProgramId }) {
  if (id === 'microsoft-office') return <OfficeAppIcons />;
  if (id === 'desain-grafis') return <DesignAppIcons />;
  return <InternetAppIcon />;
}

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  return (
    <section id="program" className="relative bg-white py-10 sm:py-14">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Side Accent Lines */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <span
              aria-hidden="true"
              className="hidden sm:block h-[2px] w-24 md:w-32 rounded-full bg-gradient-to-r from-transparent via-[#5E52C4]/50 to-[#5E52C4]"
            />
            <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#14194A] tracking-[-0.02em]">
              Pilihan Program Kursus
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block h-[2px] w-24 md:w-32 rounded-full bg-gradient-to-l from-transparent via-[#5E52C4]/50 to-[#5E52C4]"
            />
          </div>
          <p className="mt-2 text-[15.5px] sm:text-[17px] font-medium text-[#2E3466]">
            Tingkatkan kemampuan komputer Anda sesuai kebutuhan!
          </p>
        </div>

        {/* 3 Pastel Program Cards Grid */}
        <div className="relative mt-7 sm:mt-9 grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Outer corner golden sparkles matching reference */}
          <SparkleRays
            variant="two"
            className="hidden lg:block absolute -top-5 left-2 w-8 h-8 -rotate-12 z-10 pointer-events-none"
          />
          <SparkleRays
            variant="two"
            className="hidden lg:block absolute -top-5 right-2 w-8 h-8 scale-x-[-1] -rotate-12 z-10 pointer-events-none"
          />

          {COURSE_PROGRAMS.map((program) => (
            <article
              key={program.id}
              className={`relative rounded-[24px] sm:rounded-[28px] border p-4 sm:p-6 overflow-hidden transition-transform duration-200 hover:-translate-y-1 shadow-[0_8px_28px_rgba(20,25,74,0.05)] flex flex-col justify-between ${CARD_THEMES[program.cardTheme]}`}
            >
              {/* Subtle organic highlight circle inside pastel card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 w-44 h-44 rounded-full bg-white/45 blur-md"
              />

              <div className="relative z-10 grid grid-cols-12 gap-3 items-center h-full">
                {/* Left: Angled Device Visual */}
                <div className="col-span-5 flex items-center justify-center pt-2 sm:pt-4">
                  <ProgramVisual id={program.id} />
                </div>

                {/* Right: App Icons, Title, Description, CTA */}
                <div className="col-span-7 flex flex-col items-start justify-between h-full min-w-0">
                  <div className="w-full">
                    <div className="scale-[0.86] sm:scale-100 origin-left">
                      <ProgramIcons id={program.id} />
                    </div>
                    <h3 className="mt-2 sm:mt-3 text-[18px] sm:text-[21px] font-extrabold text-[#14194A] leading-tight">
                      {program.title}
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-[13px] sm:text-[14px] leading-[1.45] text-[#2F3561] font-medium">
                      {program.shortDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.id)}
                    aria-label={`Pelajari selengkapnya program ${program.title}`}
                    className="mt-3.5 sm:mt-4 inline-flex items-center gap-1 sm:gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#15286B] hover:bg-[#233D99] text-white text-[12px] sm:text-[13px] font-bold shadow-[0_6px_14px_rgba(21,40,107,0.22)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3A24B8]"
                  >
                    <span>Pelajari Selengkapnya</span>
                    <ChevronRight className="w-3.5 h-3.5 stroke-[2.8]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
