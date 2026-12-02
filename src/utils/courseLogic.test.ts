import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  generateRegistrationCode,
  getProgramById,
  getVisibleTestimonials,
  normalizeIndonesianPhone,
  stepCarouselIndex,
  validateRegistrationForm,
} from './courseLogic';
import { GRADUATE_TESTIMONIALS } from '../data/courseData';

test('validateRegistrationForm rejects empty fields with Indonesian error messages', () => {
  const result = validateRegistrationForm({
    fullName: '',
    whatsapp: '',
    programId: '',
    schedule: '',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.whatsapp);
  assert.ok(result.errors.programId);
  assert.ok(result.errors.schedule);
});

test('validateRegistrationForm accepts valid Indonesian learner registration', () => {
  const result = validateRegistrationForm({
    fullName: 'Andi Saputra',
    whatsapp: '0812-3456-7890',
    programId: 'microsoft-office',
    schedule: 'Kelas Pagi (08.30 – 10.30 WIB)',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('normalizeIndonesianPhone converts local 08 prefix to 628', () => {
  assert.equal(normalizeIndonesianPhone('0812-3456-7890'), '6281234567890');
  assert.equal(normalizeIndonesianPhone('+62 812 3456 7890'), '6281234567890');
});

test('buildWhatsAppUrl encodes text cleanly with normalized phone', () => {
  const url = buildWhatsAppUrl('0812-3456-7890', 'Halo Pintar Komputer!');
  assert.equal(
    url,
    'https://wa.me/6281234567890?text=Halo%20Pintar%20Komputer!'
  );
});

test('generateRegistrationCode creates predictable program-prefixed code', () => {
  assert.equal(generateRegistrationCode('microsoft-office', 123456789), 'PK-OFF-6789');
  assert.equal(generateRegistrationCode('desain-grafis', 1000042), 'PK-DSG-0042');
  assert.equal(generateRegistrationCode('dasar-internet', 9000999), 'PK-INT-0999');
});

test('carousel stepping wraps forward and backward cleanly', () => {
  assert.equal(stepCarouselIndex(0, 1, 6), 1);
  assert.equal(stepCarouselIndex(5, 1, 6), 0);
  assert.equal(stepCarouselIndex(0, -1, 6), 5);
});

test('getVisibleTestimonials returns exact initial trio and wraps around end', () => {
  const firstThree = getVisibleTestimonials(GRADUATE_TESTIMONIALS, 0, 3);
  assert.deepEqual(
    firstThree.map((t) => t.name),
    ['Andi Saputra', 'Siti Nurhaliza', 'Budi Santoso']
  );

  const wrapped = getVisibleTestimonials(GRADUATE_TESTIMONIALS, 5, 3);
  assert.deepEqual(
    wrapped.map((t) => t.name),
    ['Dewi Anggraini', 'Andi Saputra', 'Siti Nurhaliza']
  );
});

test('getProgramById finds existing programs and returns undefined for unknown', () => {
  assert.equal(getProgramById('desain-grafis')?.title, 'Desain Grafis');
  assert.equal(getProgramById('unknown-id'), undefined);
});
