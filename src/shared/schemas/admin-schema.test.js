import { describe, it, expect } from 'vitest';
import { BanSchema } from './admin-schema.js';

describe('BanSchema', () => {

  it('accepte un ban temporaire avec une raison', () => {
    const result = BanSchema.safeParse({ reason: 'spam', duration_days: 7 });
    expect(result.success).toBe(true);
  });

  it('accepte un ban définitif (durée null)', () => {
    const result = BanSchema.safeParse({ reason: 'spam', duration_days: null });
    expect(result.success).toBe(true);
  });

  it('accepte un ban sans raison ni durée', () => {
    const result = BanSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it.each([1, 31])('accepte une durée limite de %s jour(s)', (duration_days) => {
    const result = BanSchema.safeParse({ duration_days });
    expect(result.success).toBe(true);
  });

  it.each([0, -5, 32, 1.5, '7'])('rejette une durée invalide : %j', (duration_days) => {
    const result = BanSchema.safeParse({ duration_days });
    expect(result.success).toBe(false);
  });

  it('accepte une raison de 150 caractères', () => {
    const result = BanSchema.safeParse({ reason: 'a'.repeat(150) });
    expect(result.success).toBe(true);
  });

  it('rejette une raison trop longue (> 150 caractères)', () => {
    const result = BanSchema.safeParse({ reason: 'a'.repeat(151) });
    expect(result.success).toBe(false);
  });

  it('retire les espaces autour de la raison', () => {
    const result = BanSchema.safeParse({ reason: '  spam  ' });
    expect(result.data.reason).toBe('spam');
  });

});
