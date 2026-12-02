import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  COURSE_PROGRAMS,
  SCHEDULE_OPTIONS,
  type CourseProgram,
  type ProgramId,
} from '../data/courseData';
import {
  buildWhatsAppUrl,
  generateRegistrationCode,
  getProgramById,
  validateRegistrationForm,
  type RegistrationFormInput,
  type SavedRegistration,
} from '../utils/courseLogic';
import { WhatsAppIcon } from './BrandMarks';

/* ---------------- Program Detail Modal ---------------- */

interface ProgramDetailModalProps {
  program: CourseProgram | null;
  onClose: () => void;
  onRegisterProgram: (programId: ProgramId) => void;
}

export function ProgramDetailModal({
  program,
  onClose,
  onRegisterProgram,
}: ProgramDetailModalProps) {
  useEffect(() => {
    if (!program) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11153D]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-[26px] bg-white shadow-[0_24px_60px_rgba(16,20,64,0.28)] border border-[#E6E5F7] overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#24197D] via-[#3725B0] to-[#4733C8] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <div className="text-[12.5px] font-bold text-[#FAD338]">
              Kurikulum Kursus Offline · {program.level}
            </div>
            <h3 id="program-modal-title" className="text-[24px] font-extrabold mt-0.5">
              {program.title}
            </h3>
            <p className="text-[14px] text-[#E5E3FA] mt-1">{program.shortDescription}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail program"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Quick Facts Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#F5F4FD] p-3.5 border border-[#E7E5F8]">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#5A5F8A]">
                <Clock className="w-3.5 h-3.5 text-[#3A24B8]" aria-hidden="true" />
                <span>Durasi</span>
              </div>
              <div className="mt-1 text-[14px] font-extrabold text-[#14194A]">
                {program.duration}
              </div>
            </div>
            <div className="rounded-2xl bg-[#F5F4FD] p-3.5 border border-[#E7E5F8]">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#5A5F8A]">
                <Calendar className="w-3.5 h-3.5 text-[#3A24B8]" aria-hidden="true" />
                <span>Jadwal</span>
              </div>
              <div className="mt-1 text-[14px] font-extrabold text-[#14194A]">
                {program.sessions}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FFF8E4] p-3.5 border border-[#F6E2A3]">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#7C5B08]">
                <BookOpen className="w-3.5 h-3.5 text-[#C28A06]" aria-hidden="true" />
                <span>Biaya Kursus</span>
              </div>
              <div className="mt-1 text-[16px] font-extrabold text-[#14194A] tabular-nums">
                {program.priceLabel}
              </div>
            </div>
          </div>

          {/* Curriculum */}
          <div>
            <h4 className="text-[15px] font-extrabold text-[#14194A]">
              Materi yang Dipelajari
            </h4>
            <ul className="mt-2.5 space-y-2">
              {program.curriculum.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-[14px] text-[#282E5D] font-medium"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#3A24B8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Highlights */}
          <div className="rounded-2xl bg-[#F8F9FE] border border-[#E8EAF7] p-4">
            <h4 className="text-[14px] font-extrabold text-[#14194A]">
              Keunggulan Kelas
            </h4>
            <ul className="mt-2 space-y-1.5 text-[13.5px] text-[#323866] font-medium">
              {program.highlights.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#FAF9FE] border-t border-[#ECEBF8] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-[14px] font-bold text-[#424878] hover:bg-[#ECEBF8] transition-colors cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => onRegisterProgram(program.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FAD338] to-[#F3B714] hover:from-[#F6CB25] hover:to-[#E6A90B] text-[#14194A] font-extrabold text-[14.5px] shadow-[0_8px_18px_rgba(243,183,20,0.34)] transition-all cursor-pointer"
          >
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            <span>Daftar Program Ini</span>
            <ChevronRight className="w-4 h-4 stroke-[2.8]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Registration Modal ---------------- */

interface RegistrationModalProps {
  isOpen: boolean;
  initialProgramId: ProgramId | '';
  onClose: () => void;
  onRegistrationComplete: (record: SavedRegistration) => void;
}

export function RegistrationModal({
  isOpen,
  initialProgramId,
  onClose,
  onRegistrationComplete,
}: RegistrationModalProps) {
  const [form, setForm] = useState<RegistrationFormInput>({
    fullName: '',
    whatsapp: '',
    programId: initialProgramId || 'microsoft-office',
    schedule: SCHEDULE_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof RegistrationFormInput, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] = useState<SavedRegistration | null>(
    null
  );

  useEffect(() => {
    if (isOpen) {
      setForm({
        fullName: '',
        whatsapp: '',
        programId: initialProgramId || 'microsoft-office',
        schedule: SCHEDULE_OPTIONS[0],
        notes: '',
      });
      setErrors({});
      setSubmittedRecord(null);
    }
  }, [isOpen, initialProgramId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateRegistrationForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const program = getProgramById(form.programId);
    const programId = (program?.id ?? 'microsoft-office') as ProgramId;
    const record: SavedRegistration = {
      code: generateRegistrationCode(programId, Date.now()),
      fullName: form.fullName.trim(),
      whatsapp: form.whatsapp.trim(),
      programId,
      programTitle: program?.title ?? 'Microsoft Office',
      schedule: form.schedule,
      notes: (form.notes ?? '').trim(),
      createdAt: new Date().toISOString(),
    };

    setErrors({});
    setSubmittedRecord(record);
    onRegistrationComplete(record);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11153D]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[26px] bg-white shadow-[0_24px_60px_rgba(16,20,64,0.28)] border border-[#E6E5F7] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#24197D] via-[#3725B0] to-[#4733C8] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <div className="text-[12.5px] font-bold text-[#FAD338]">
              Kursus Komputer Offline · Kota Bandung
            </div>
            <h3 id="registration-modal-title" className="text-[22px] font-extrabold mt-0.5">
              {submittedRecord ? 'Pendaftaran Berhasil!' : 'Daftar Kelas Sekarang'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir pendaftaran"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {submittedRecord ? (
          <div className="p-6 space-y-5 overflow-y-auto">
            <div className="rounded-2xl bg-[#ECFDF3] border border-[#BBF7D0] p-4 flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#18983E] shrink-0 mt-0.5" />
              <div>
                <div className="font-extrabold text-[#14532D] text-[15px]">
                  Data pendaftaran Anda telah tercatat
                </div>
                <p className="text-[13.5px] text-[#166534] mt-0.5">
                  Tim Pintar Komputer akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi jadwal mulai kelas.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F6F6FE] border border-[#E5E3F8] p-4 space-y-2 text-[14px]">
              <div className="flex justify-between gap-4">
                <span className="text-[#5C618C] font-medium">Kode Pendaftaran</span>
                <span className="font-extrabold text-[#3A24B8] tabular-nums">
                  {submittedRecord.code}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5C618C] font-medium">Nama Peserta</span>
                <span className="font-bold text-[#14194A]">{submittedRecord.fullName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5C618C] font-medium">Program</span>
                <span className="font-bold text-[#14194A]">{submittedRecord.programTitle}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5C618C] font-medium">Pilihan Jadwal</span>
                <span className="font-bold text-[#14194A] text-right">{submittedRecord.schedule}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  CONTACT_INFO.whatsappNumber,
                  `Halo Pintar Komputer! Saya sudah mendaftar dengan kode ${submittedRecord.code}.\nNama: ${submittedRecord.fullName}\nProgram: ${submittedRecord.programTitle}\nJadwal: ${submittedRecord.schedule}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#24B84A] hover:bg-[#1EA340] text-white font-extrabold text-[14.5px] shadow-[0_8px_18px_rgba(36,184,74,0.32)] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Konfirmasi via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-full bg-[#EFEFFC] hover:bg-[#E3E1FA] text-[#14194A] font-bold text-[14px] cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label
                htmlFor="reg-full-name"
                className="block text-[13.5px] font-bold text-[#14194A] mb-1.5"
              >
                Nama Lengkap <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="reg-full-name"
                type="text"
                value={form.fullName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, fullName: e.target.value }));
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Contoh: Andi Saputra"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-[14.5px] text-[#14194A] placeholder:text-[#969BB8] focus:outline-none focus:ring-2 focus:ring-[#3A24B8] ${
                  errors.fullName ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#D7D8EE] bg-white'
                }`}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-[12.5px] font-semibold text-[#DC2626]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-whatsapp"
                className="block text-[13.5px] font-bold text-[#14194A] mb-1.5"
              >
                Nomor WhatsApp Aktif <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="reg-whatsapp"
                type="tel"
                value={form.whatsapp}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, whatsapp: e.target.value }));
                  if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                }}
                placeholder="Contoh: 081234567890"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-[14.5px] text-[#14194A] placeholder:text-[#969BB8] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#3A24B8] ${
                  errors.whatsapp ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#D7D8EE] bg-white'
                }`}
              />
              {errors.whatsapp && (
                <p role="alert" className="mt-1 text-[12.5px] font-semibold text-[#DC2626]">
                  {errors.whatsapp}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-program"
                  className="block text-[13.5px] font-bold text-[#14194A] mb-1.5"
                >
                  Pilih Program Kursus
                </label>
                <select
                  id="reg-program"
                  value={form.programId}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      programId: e.target.value as ProgramId,
                    }))
                  }
                  className="w-full rounded-xl border border-[#D7D8EE] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#14194A] focus:outline-none focus:ring-2 focus:ring-[#3A24B8]"
                >
                  {COURSE_PROGRAMS.map((prog) => (
                    <option key={prog.id} value={prog.id}>
                      {prog.title} ({prog.priceLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-schedule"
                  className="block text-[13.5px] font-bold text-[#14194A] mb-1.5"
                >
                  Jadwal Belajar
                </label>
                <select
                  id="reg-schedule"
                  value={form.schedule}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, schedule: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#D7D8EE] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#14194A] focus:outline-none focus:ring-2 focus:ring-[#3A24B8]"
                >
                  {SCHEDULE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-notes"
                className="block text-[13.5px] font-bold text-[#14194A] mb-1.5"
              >
                Catatan Tambahan (Opsional)
              </label>
              <textarea
                id="reg-notes"
                rows={2}
                value={form.notes}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Contoh: Pemula dari nol, ingin mulai minggu depan"
                className="w-full rounded-xl border border-[#D7D8EE] bg-white px-3.5 py-2 text-[14px] text-[#14194A] placeholder:text-[#969BB8] focus:outline-none focus:ring-2 focus:ring-[#3A24B8]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full text-[14px] font-bold text-[#424878] hover:bg-[#EFEFFC] transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FAD338] to-[#F3B714] hover:from-[#F6CB25] hover:to-[#E6A90B] text-[#14194A] font-extrabold text-[14.5px] shadow-[0_8px_18px_rgba(243,183,20,0.34)] transition-all cursor-pointer"
              >
                <span>Kirim Pendaftaran</span>
                <ChevronRight className="w-4 h-4 stroke-[2.8]" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
