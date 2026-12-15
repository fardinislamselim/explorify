import { z } from 'zod';
import { UserRole, UserStatus } from '@prisma/client';

export const updateMyProfileSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100, 'Full name must not exceed 100 characters').optional(),
    phone: z.string().trim().min(6, 'Phone must be at least 6 characters').max(20, 'Phone must not exceed 20 characters').optional(),
  }),
});

export const updateUserRoleOrStatusSchema = z.object({
  body: z.object({
    role: z.enum([UserRole.GUEST, UserRole.STAFF, UserRole.HOUSEKEEPING, UserRole.MANAGER, UserRole.ADMIN]).optional(),
    status: z.enum([UserStatus.active, UserStatus.blocked]).optional(),
  }),
});