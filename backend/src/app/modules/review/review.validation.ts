
import { z } from "zod";

const createReview = z.object({
  body: z.object({
    bookingId: z.string().min(1),
    rating: z.number().int().min(1).max(5),
    title: z.string().min(3).max(100).optional(),
    comment: z.string().trim().min(10).max(2000),
    images: z.array(z.string().url()).max(5).optional(),
  }),
});

const updateReview = z.object({
  body: z.object({
    rating: z.number().int().min(1).max(5).optional(),
    title: z.string().trim().min(3).max(100).optional(),
    comment: z.string().trim().min(10).max(2000).optional(),
    images: z.array(z.string().url()).max(5).optional(),
  }).strict().refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required to update review",
    }
  ),
});

export const reviewValidation = {
  createReview,
  updateReview,
};
