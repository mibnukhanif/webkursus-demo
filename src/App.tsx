import React, { useState } from 'react';
import { type ProgramId } from './data/courseData';
import { getProgramById, type SavedRegistration } from './utils/courseLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationAndCtaSection } from './components/LocationAndCtaSection';
import { Footer } from './components/Footer';
import { ProgramDetailModal, RegistrationModal } from './components/Modals';

const STORAGE_KEY = 'pintar_komputer_registrations_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [selectedProgramId, setSelectedProgramId] = useState<ProgramId | null>(null);
  const [registrationOpen, setRegistrationOpen] = useState<boolean>(false);
  const [registrationProgramId, setRegistrationProgramId] = useState<ProgramId | ''>('');

  const selectedProgram = selectedProgramId
    ? getProgramById(selectedProgramId) ?? null
    : null;

  const handleOpenProgramDetail = (programId: ProgramId) => {
    setSelectedProgramId(programId);
  };

  const handleOpenRegistration = (programId: ProgramId | '' = '') => {
    setSelectedProgramId(null);
    setRegistrationProgramId(programId);
    setRegistrationOpen(true);
  };

  const handleRegistrationComplete = (record: SavedRegistration) => {
    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: SavedRegistration[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#14194A] flex flex-col">
      <Header
        activeSection={activeSection}
        onSelectProgram={handleOpenProgramDetail}
        onNavigateSection={setActiveSection}
      />

      <main className="flex-1">
        <HeroSection onOpenRegistration={() => handleOpenRegistration('')} />
        <ProgramsSection onSelectProgram={handleOpenProgramDetail} />
        <FacilitiesSection />
        <TestimonialsSection />
        <LocationAndCtaSection />
      </main>

      <Footer />

      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgramId(null)}
        onRegisterProgram={(id) => handleOpenRegistration(id)}
      />

      <RegistrationModal
        isOpen={registrationOpen}
        initialProgramId={registrationProgramId}
        onClose={() => setRegistrationOpen(false)}
        onRegistrationComplete={handleRegistrationComplete}
      />
    </div>
  );
}
