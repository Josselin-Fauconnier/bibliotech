import { z } from 'zod';

const PasswordSchema = z.string()
  .min(12, '12 caractères minimum')
  .regex(/[A-Z]/, 'Une majuscule est requise')
  .regex(/[a-z]/, 'Une minuscule est requise')
  .regex(/[0-9]/, 'Un chiffre est requis')
  .regex(/[^A-Za-z0-9]/, 'Un caractère spécial est requis');

// Préfixe des comptes supprimés. MySQL ignore les accents : « supprimé_5 » = « supprime_5 ».
function isReservedUsername(name) {
  const withoutAccents = name.normalize('NFKD').replace(/\p{M}/gu, '');
  return /^supprime_/i.test(withoutAccents);
}

export const RegisterSchema = z.object({
  username: z.string().min(2, '2 caractères minimum').max(20, '20 caractères maximum')
    .refine((name) => !isReservedUsername(name), "Ce pseudo n'est pas disponible"),
  email: z.email('Adresse e-mail invalide'),
  password: PasswordSchema,
});

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Le mot de passe actuel est requis'),
  newPassword: PasswordSchema,
});

export const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});
