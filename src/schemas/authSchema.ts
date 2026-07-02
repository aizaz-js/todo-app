// src/schemas/authSchema.ts
import { z } from 'zod';

/*
 * Zod schema for the Login form.
 * Simple validation — Supabase will reject wrong credentials separately.
 */
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

/*
 * Zod schema for the Signup form.
 * Adds a confirm-password field with a cross-field validation rule.
 */
export const signupSchema = z
  .object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Please confirm your password'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // attach the error to the confirmPassword field
  });

/*
 * TypeScript types inferred directly from the Zod schemas.
 * `z.infer<typeof schema>` reads the schema shape and produces a matching TS type.
 * This keeps validation rules and types in perfect sync — change the schema, the type updates automatically.
 */
export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
