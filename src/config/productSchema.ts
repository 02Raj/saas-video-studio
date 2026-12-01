import { z } from 'zod';

export const BrandColorsSchema = z.object({
  background: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  surface: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  surfaceElevated: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  border: z.string(),
  textPrimary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  textSecondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  success: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  danger: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

export const FeatureItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  iconName: z.string().min(1),
});

export const ProductConfigSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  website: z.string().min(1),
  appUrl: z.string().optional(),
  logoPath: z.string().optional(),
  brandColors: BrandColorsSchema,
  features: z.array(FeatureItemSchema).min(1),
  targetAudience: z.array(z.string().min(1)).min(1),
  screenshots: z.array(z.string()).default([]),
  cta: z.object({
    headline: z.string().min(1),
    buttonText: z.string().min(1),
    subtext: z.string().optional(),
  }),
  videoDurationSeconds: z.number().positive(),
  fps: z.number().int().positive().default(30),
  language: z.string().default('en-IN'),
});

export type BrandColors = z.infer<typeof BrandColorsSchema>;
export type FeatureItem = z.infer<typeof FeatureItemSchema>;
export type ProductConfig = z.infer<typeof ProductConfigSchema>;

export function validateProductConfig(config: unknown): ProductConfig {
  return ProductConfigSchema.parse(config);
}
