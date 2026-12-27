import { z } from 'zod';

const MAX_BAN_TEMPORAIRE = 31; 

export const BanSchema = z.object({
  reason: z.string().trim().max(150, '150 caractères maximum').nullish(),
  duration_days: z.number()
    .int('Nombre de jours entier requis')
    .min(1, '1 jour minimum')
    .max(MAX_BAN_TEMPORAIRE, `${MAX_BAN_TEMPORAIRE} jours maximum, laissez vide pour un bannissement définitif`)
    .nullish(),
});
