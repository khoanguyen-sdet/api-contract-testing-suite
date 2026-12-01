import { z } from 'zod';

export const UserSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  username: z.string().min(1),
  email: z.string().email(),
  phone: z.string(),
  website: z.string(),
});

export const UserListSchema = z.array(UserSchema).min(1);

export type User = z.infer<typeof UserSchema>;
