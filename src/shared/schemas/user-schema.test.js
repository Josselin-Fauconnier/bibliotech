import { describe, it, expect } from 'vitest';
import { RegisterSchema, LoginSchema, ChangePasswordSchema } from './user-schema.js';

describe('RegisterSchema', () => {

  it('accepte des données valides', () => {
    const result = RegisterSchema.safeParse({
      username: 'Alice',
      email: 'alice@mail.com',
      password: 'Secure123!+aq',
    });
    expect(result.success).toBe(true);
  });

  it('rejette un email invalide', () => {
    const result = RegisterSchema.safeParse({
      username: 'Alice',
      email: 'pas-un-email',
      password: 'Secure123!',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un mot de passe trop court', () => {
    const result = RegisterSchema.safeParse({
      username: 'Alice',
      email: 'alice@mail.com',
      password: 'Ab1!',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un mot de passe sans majuscule', () => {
    const result = RegisterSchema.safeParse({
      username: 'Alice',
      email: 'alice@mail.com',
      password: 'secure123!abc',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un mot de passe sans minuscule', () => {
    const result = RegisterSchema.safeParse({
      username: 'Alice',
      email: 'alice@mail.com',
      password: 'QMS6123!XLSLKSL',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un mot de passe sans nombre', () => {
    const result = RegisterSchema.safeParse({
      username: 'Alice',
      email: 'alice@mail.com',
      password: 'secure*Zl!abc',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un mot de passe sans caractère spécial', () => {
    const result = RegisterSchema.safeParse({
      username: 'Alice',
      email: 'alice@mail.com',
      password: 'Secure123abc',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un username trop court (< 2 caractères)', () => {
    const result = RegisterSchema.safeParse({
      username: 'A',
      email: 'alice@mail.com',
      password: 'Secure123!+aq',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un username trop long (> 20 caractères)', () => {
    const result = RegisterSchema.safeParse({
      username: 'a'.repeat(21),
      email: 'alice@mail.com',
      password: 'Secure123!+aq',
    });
    expect(result.success).toBe(false);
  });

});

describe('LoginSchema', () => {

  it('accepte des données valides', () => {
    const result = LoginSchema.safeParse({
      email: 'alice@mail.com',
      password: 'Secure123!+aq',
    });
    expect(result.success).toBe(true);
  });

  it('rejette un email invalide', () => {
    const result = LoginSchema.safeParse({
      email: 'pas-un-email',
      password: 'Secure123!+aq',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un mot de passe vide', () => {
    const result = LoginSchema.safeParse({
      email: 'alice@mail.com',
      password: '',
    });
    expect(result.success).toBe(false);
  });

  it('rejette si sans email', () => {
    const result = LoginSchema.safeParse({
      password: 'Secure123!+aq',
    });
    expect(result.success).toBe(false);
  });

});

describe('ChangePasswordSchema', () => {

  it('accepte un nouveau mot de passe valide, même si l\'actuel est faible', () => {
    const result = ChangePasswordSchema.safeParse({
      currentPassword: 'a',
      newPassword: 'Secure123!+aq',
    });
    expect(result.success).toBe(true);
  });

  it('rejette un nouveau mot de passe trop faible', () => {
    const result = ChangePasswordSchema.safeParse({
      currentPassword: 'Secure123!+aq',
      newPassword: 'a',
    });
    expect(result.success).toBe(false);
  });

  it('rejette un mot de passe actuel vide', () => {
    const result = ChangePasswordSchema.safeParse({
      currentPassword: '',
      newPassword: 'Secure123!+aq',
    });
    expect(result.success).toBe(false);
  });

});
