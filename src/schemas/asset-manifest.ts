import { z } from 'zod';

export const SLOT_SPECS = {
  showcase_full: { width: 1024, height: 1440, ratio: '32:45', label: 'Showcase Full Portrait' },
  dialog_avatar: { width: 256, height: 256, ratio: '1:1', label: 'Dialog Avatar' },
  unit_icon: { width: 128, height: 128, ratio: '1:1', label: 'Unit Icon' },
  story_banner: { width: 1600, height: 900, ratio: '16:9', label: 'Story Banner' },
} as const;

export type AssetSlot = keyof typeof SLOT_SPECS;

export const AssetSlotSchema = z.enum([
  'showcase_full',
  'dialog_avatar',
  'unit_icon',
  'story_banner',
]);

export const AssetStatusSchema = z.enum(['placeholder', 'ready']);
export type AssetStatus = z.infer<typeof AssetStatusSchema>;

export const FocalPointSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
});
export type FocalPoint = z.infer<typeof FocalPointSchema>;

export const AssetEntrySchema = z
  .object({
    id: z
      .string()
      .regex(
        /^[a-z0-9][a-z0-9._-]*$/,
        'Asset ID must start with lowercase alphanumeric and contain only a-z, 0-9, ".", "_", "-"',
      ),
    slot: AssetSlotSchema,
    status: AssetStatusSchema,
    src: z.string().min(1),
    alt: z.string().min(1),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    focalPoint: FocalPointSchema.default({ x: 50, y: 50 }),
    label: z.string().optional(),
  })
  .superRefine((entry, ctx) => {
    const spec = SLOT_SPECS[entry.slot];
    if (entry.width !== spec.width || entry.height !== spec.height) {
      ctx.addIssue({
        code: 'custom',
        message: `Slot "${entry.slot}" requires ${spec.width}x${spec.height}, received ${entry.width}x${entry.height}`,
      });
    }

    if (entry.status === 'placeholder') {
      if (!entry.src.startsWith('/placeholders/') || !entry.src.endsWith('.svg')) {
        ctx.addIssue({
          code: 'custom',
          message: `Placeholder asset "${entry.id}" must use /placeholders/*.svg (got "${entry.src}")`,
        });
      }
    }

    if (entry.status === 'ready') {
      if (!entry.src.startsWith('https://')) {
        ctx.addIssue({
          code: 'custom',
          message: `Ready asset "${entry.id}" must use an HTTPS R2 URL (got "${entry.src}")`,
        });
      }
    }
  });

export type AssetEntry = z.infer<typeof AssetEntrySchema>;

export const AssetsManifestSchema = z
  .object({
    schemaVersion: z.literal('1.0.0'),
    generatedBy: z.string().min(1),
    assets: z.record(z.string(), AssetEntrySchema),
  })
  .superRefine((manifest, ctx) => {
    for (const [key, entry] of Object.entries(manifest.assets)) {
      if (key !== entry.id) {
        ctx.addIssue({
          code: 'custom',
          message: `Manifest key "${key}" does not match entry.id "${entry.id}"`,
        });
      }
    }
  });

export type AssetsManifest = z.infer<typeof AssetsManifestSchema>;
