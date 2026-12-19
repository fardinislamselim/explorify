import { z } from 'zod';
import { RoomStatus } from '@prisma/client';

const amenitiesSchema = z
  .union([z.array(z.string().trim().min(1)), z.string()])
  .optional()
  .transform((val) => {
    if (val === undefined) return undefined;
    if (Array.isArray(val)) return val.filter(Boolean);
    if (val.trim() === '') return [];
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // comma-separated fallback
    }
    return val
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  });

const imagesSchema = z
  .union([z.array(z.string().trim().min(1)), z.string()])
  .optional()
  .transform((val) => {
    if (val === undefined) return undefined;
    if (Array.isArray(val)) return val.filter(Boolean);
    if (val.trim() === '') return [];
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // single URL fallback
    }
    return [val.trim()];
  });

export const createRoomSchema = z.object({
  body: z.object({
    roomNumber: z.string().trim().min(1, 'Room number is required'),
    floor: z.coerce.number().int().nonnegative().optional(),
    beds: z.string().trim().optional(),
    size: z.string().trim().optional(),
    slug: z.string().trim().min(2).max(100).optional(),
    title: z.string().trim().min(2).max(100).optional(),
    status: z.enum(RoomStatus).optional(),
    isActive: z.coerce.boolean().optional(),
    propertyId: z.string().trim().min(1, 'Property ID is required'),
    categoryId: z.string().trim().min(1, 'Category ID is required'),
    amenities: amenitiesSchema,
    images: imagesSchema,
  }),
});

export const updateRoomSchema = z.object({
  body: z.object({
    roomNumber: z.string().trim().min(1).optional(),
    floor: z.coerce.number().int().nonnegative().optional(),
    beds: z.string().trim().optional(),
    size: z.string().trim().optional(),
    slug: z.string().trim().min(2).max(100).optional(),
    title: z.string().trim().min(2).max(100).optional(),
    status: z.enum(RoomStatus).optional(),
    isActive: z.coerce.boolean().optional(),
    propertyId: z.string().trim().min(1).optional(),
    categoryId: z.string().trim().min(1).optional(),
    amenities: amenitiesSchema,
    images: imagesSchema,
  }),
});
