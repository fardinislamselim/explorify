import { z } from 'zod';

const amenitiesSchema = z
  .string()
  .optional()
  .transform((val) => {
    if (!val || val.trim() === '') return undefined;
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // Fallback to comma-separated string
    }
    return val
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  });

export const createRoomSchema = z.object({
  body: z.object({
    roomNumber: z.string().trim().min(1, 'Room number is required'),
    floor: z.coerce.number().int().nonnegative().optional(),
    pricePerNight: z.coerce.number().positive('Price per night must be positive'),
    capacity: z.coerce.number().int().positive('Capacity must be at least 1'),
    status: z
      .enum(['AVAILABLE', 'OCCUPIED', 'RESERVED', 'CLEANING', 'MAINTENANCE'])
      .optional(),
    propertyId: z.string().trim().min(1, 'Property ID is required'),
    categoryId: z.string().trim().min(1, 'Category ID is required'),
    amenities: amenitiesSchema,
  }),
});

export const updateRoomSchema = z.object({
  body: z.object({
    roomNumber: z.string().trim().min(1).optional(),
    floor: z.coerce.number().int().nonnegative().optional(),
    pricePerNight: z.coerce.number().positive().optional(),
    capacity: z.coerce.number().int().positive().optional(),
    status: z
      .enum(['AVAILABLE', 'OCCUPIED', 'RESERVED', 'CLEANING', 'MAINTENANCE'])
      .optional(),
    propertyId: z.string().trim().min(1).optional(),
    categoryId: z.string().trim().min(1).optional(),
    amenities: amenitiesSchema,
  }),
});
