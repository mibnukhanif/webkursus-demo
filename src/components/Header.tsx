import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Home, Menu, X } from 'lucide-react';
import { CONTACT_INFO, COURSE_PROGRAMS, type ProgramId } from '../data/courseData';
import { buildWhatsAppUrl } from '../utils/courseLogic';
import { PintarKomputerLogo, WhatsAppIcon } from './BrandMarks';

interface HeaderProps {
  activeSection: string;
  onSelectProgram: (programId: ProgramId) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({
  activeSection,
  onSelectProgram,
  onNavigateSection,
}: HeaderProps) {
  const [programMenuOpen, setProgramMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = buildWhatsAppUrl(
    CONTACT_INFO.whatsappNumber,
    'Halo Admin Pintar Komputer, saya ingin bertanya tentang jadwal dan pendaftaran kursus komputer offline.'
  );

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProgramMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setProgramMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navItems = [
    { id: 'fasilitas', label: 'Fasilitas', href: '#fasilitas' },
    { id: 'testimoni', label: 'Testimoni', href: '#testimoni' },
    { id: 'lokasi', label: 'Lokasi', href: '#lokasi' },
    { id: 'kontak', label: 'Kontak', href: '#kontak' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ECEBFA]/80">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] sm:h-[76px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#beranda"
          onClick={() => onNavigateSection('beranda')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8] rounded-lg"
          aria-label="Pintar Komputer Beranda"
        >
          <PintarKomputerLogo variant="dark" />
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-1.5 xl:gap-3"
        >
          <a
            href="#beranda"
            onClick={() => onNavigateSection('beranda')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[14px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8] ${
              activeSection === 'beranda'
                ? 'bg-[#3824B5] text-white shadow-[0_4px_14px_rgba(56,36,181,0.3)]'
                : 'text-[#1A1F54] hover:text-[#3824B5] hover:bg-[#F3F2FC]'
            }`}
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Beranda</span>
          </a>

          {/* Interactive Program Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProgramMenuOpen((prev) => !prev)}
              aria-expanded={programMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8] ${
                activeSection === 'program' || programMenuOpen
                  ? 'text-[#3824B5] bg-[#F3F2FC]'
                  : 'text-[#1A1F54] hover:text-[#3824B5] hover:bg-[#F3F2FC]'
              }`}
            >
              <span>Program</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  programMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {programMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-64 rounded-2xl bg-white shadow-[0_16px_40px_rgba(20,25,74,0.14)] border border-[#E8E7F7] p-2 z-50"
              >
                {COURSE_PROGRAMS.map((program) => (
                  <button
                    key={program.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProgramMenuOpen(false);
                      onNavigateSection('program');
                      onSelectProgram(program.id);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F4F3FD] transition-colors cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8]"
                  >
                    <div className="text-[14px] font-bold text-[#14194A]">
                      {program.title}
                    </div>
                    <div className="text-[12px] text-[#555B85] mt-0.5 line-clamp-1">
                      {program.shortDescription}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onNavigateSection(item.id)}
              className={`px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A24B8] ${
                activeSection === item.id
                  ? 'text-[#3824B5] bg-[#F3F2FC]'
                  : 'text-[#1A1F54] hover:text-[#3824B5] hover:bg-[#F3F2FC]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Golden-Yellow Chat WhatsApp CTA & Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#FBD43A] to-[#F4BA17] hover:from-[#F6CB25] hover:to-[#E8AD0E] text-[#14194A] font-bold text-[12.5px] sm:text-[14px] shadow-[0_6px_18px_rgba(244,186,23,0.34)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3A24B8]"
          >
            <WhatsAppIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#14194A]" />
            <span>Chat WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#14194A] hover:bg-[#F3F2FC] active:bg-[#E9E7FA] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#ECEBFA] px-4 py-4 shadow-lg">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1.5">
            <a
              href="#beranda"
              onClick={() => {
                onNavigateSection('beranda');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3824B5] text-white font-semibold text-sm"
            >
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </a>

            <div className="px-4 pt-2 pb-1 text-xs font-bold uppercase tracking-wider text-[#646994]">
              Pilihan Program
            </div>
            {COURSE_PROGRAMS.map((program) => (
              <button
                key={program.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateSection('program');
                  onSelectProgram(program.id);
                }}
                className="text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#1A1F54] hover:bg-[#F3F2FC]"
              >
                {program.title}
              </button>
            ))}

            <div className="h-px bg-[#ECEBFA] my-1.5" />
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  onNavigateSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#1A1F54] hover:bg-[#F3F2FC]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
