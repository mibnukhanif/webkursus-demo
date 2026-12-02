import { COURSE_PROGRAMS, type CourseProgram, type ProgramId, type TestimonialItem } from '../data/courseData';

export interface RegistrationFormInput {
  fullName: string;
  whatsapp: string;
  programId: ProgramId | '';
  schedule: string;
  notes?: string;
}

export interface RegistrationValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof RegistrationFormInput, string>>;
}

export interface SavedRegistration {
  code: string;
  fullName: string;
  whatsapp: string;
  programId: ProgramId;
  programTitle: string;
  schedule: string;
  notes: string;
  createdAt: string;
}

export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

export function validateRegistrationForm(
  input: RegistrationFormInput
): RegistrationValidationResult {
  const errors: Partial<Record<keyof RegistrationFormInput, string>> = {};

  const trimmedName = input.fullName.trim();
  if (trimmedName.length < 3) {
    errors.fullName = 'Nama lengkap minimal 3 karakter.';
  }

  const digits = input.whatsapp.replace(/\D/g, '');
  const looksIndonesian =
    digits.startsWith('08') || digits.startsWith('628');
  if (!looksIndonesian || digits.length < 10 || digits.length > 15) {
    errors.whatsapp = 'Masukkan nomor WhatsApp aktif (contoh: 081234567890).';
  }

  const validProgramIds = COURSE_PROGRAMS.map((p) => p.id);
  if (!input.programId || !validProgramIds.includes(input.programId as ProgramId)) {
    errors.programId = 'Pilih salah satu program kursus.';
  }

  if (!input.schedule.trim()) {
    errors.schedule = 'Pilih jadwal belajar yang diinginkan.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getProgramById(id: ProgramId | string): CourseProgram | undefined {
  return COURSE_PROGRAMS.find((program) => program.id === id);
}

export function generateRegistrationCode(programId: ProgramId, timestampMs: number): string {
  const prefixMap: Record<ProgramId, string> = {
    'microsoft-office': 'OFF',
    'desain-grafis': 'DSG',
    'dasar-internet': 'INT',
  };
  const suffix = String(timestampMs % 10000).padStart(4, '0');
  return `PK-${prefixMap[programId]}-${suffix}`;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const normalized = normalizeIndonesianPhone(phoneNumber);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function stepCarouselIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

export function getVisibleTestimonials(
  all: TestimonialItem[],
  startIndex: number,
  count: number
): TestimonialItem[] {
  if (all.length === 0 || count <= 0) return [];
  const safeCount = Math.min(count, all.length);
  const items: TestimonialItem[] = [];
  for (let i = 0; i < safeCount; i += 1) {
    const idx = stepCarouselIndex(startIndex, i, all.length);
    items.push(all[idx]);
  }
  return items;
}
