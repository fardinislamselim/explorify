import { z } from 'zod';

export const createReport = z.object({
  body: z
    .object({
      propertyId: z.string().min(1).optional(),
      bookingId: z.string().min(1).optional(),
      reportedUserId: z.string().min(1).optional(),
      category: z.enum([
        'SERVICE',
        'STAFF_BEHAVIOR',
        'ROOM_ISSUE',
        'CLEANLINESS',
        'BOOKING_ISSUE',
        'PAYMENT_ISSUE',
        'FACILITY_ISSUE',
        'PROPERTY_ISSUE',
        'OTHER',
      ]),
      subject: z.string().trim().min(3).max(150),
      description: z.string().trim().min(10).max(3000),
      images: z.array(z.string().url()).max(5).optional(),
      priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
    })
    .strict(),
});

export const updateReport = z.object({
  body: z
    .object({
      propertyId: z.string().min(1).nullable().optional(),
      bookingId: z.string().min(1).nullable().optional(),
      reportedUserId: z.string().min(1).nullable().optional(),
      category: z
        .enum([
          'SERVICE',
          'STAFF_BEHAVIOR',
          'ROOM_ISSUE',
          'CLEANLINESS',
          'BOOKING_ISSUE',
          'PAYMENT_ISSUE',
          'FACILITY_ISSUE',
          'PROPERTY_ISSUE',
          'OTHER',
        ])
        .optional(),
      subject: z.string().trim().min(3).max(150).optional(),
      description: z.string().trim().min(10).max(3000).optional(),
      images: z.array(z.string().url()).max(5).optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field is required to update report',
    }),
});

export const updateReportByAdmin = z.object({
  body: z
    .object({
      priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
      status: z.enum(['PENDING', 'UNDER_REVIEW', 'RESOLVED', 'REJECTED', 'CLOSED']).optional(),
      assignedToId: z.string().min(1).nullable().optional(),
      adminNote: z.string().trim().max(3000).nullable().optional(),
      resolution: z.string().trim().max(3000).nullable().optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field is required to update report',
    }),
});

export const reportValidation = {
  createReport,
  updateReport,
  updateReportByAdmin,
};

export const reportsValidation = reportValidation;