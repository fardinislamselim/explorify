import { status } from "http-status";
import { ApiError } from "../../errors/ApiError";
import { prisma } from "../../lib/prisma";

type CreateReviewPayload = {
  bookingId: string;
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
};
type UpdateReviewPayload = {
  rating?: number;
  title?: string;
  comment: string;
  images?: string[];
};

const createReview = async (
  userId: string,
  payload: CreateReviewPayload
) => {
  const booking = await prisma.booking.findUnique({
    where: {
      id: payload.bookingId,
    },
    include: {
      room: true,
    },
  });

  if (!booking) {
    throw new ApiError(status.NOT_FOUND, "Booking not found");
  }
  if (booking.userId !== userId) {
    throw new ApiError(status.FORBIDDEN, "You are not authorized to review this booking");
  }
  if (booking.status !== "CHECKED_OUT") {
    throw new ApiError(status.BAD_REQUEST, "You can only review completed bookings");
  }
  const existingReview = await prisma.review.findUnique({
    where: {
      bookingId: payload.bookingId,
    },
  });

  if (existingReview) {
    throw new ApiError(status.BAD_REQUEST, "You have already reviewed this booking");
  }

  // Create review
  const result = await prisma.review.create({
    data: {
      userId,
      bookingId: booking.id,
      propertyId: booking.room.propertyId,
      rating: payload.rating,
      title: payload.title,
      comment: payload.comment,
      images: payload.images ?? [],
      status: "PENDING",
    },
  });

  return result;
};

const getReview = async (reviewId: string) => {
  const review = await prisma.review.findFirst({
    where:{
      id:reviewId
    },
    include:{
      user:{
        select:{
          id:true,
          fullName:true,
          avatar:true,

        }
      },
      property:{
        select:{
          id:true,
          name:true,
          slug: true,
          city: true,
        }
      },
        booking: {
        select: {
          id: true,
          bookingCode: true,
          checkInDate: true,
          checkOutDate: true,
        },
      },
    },
  })


    if (!review) {
    throw new ApiError(
      status.NOT_FOUND,
      "Review not found"
    );
  }

  return review;

}


const getAllReviews = async (propertyId: string) => {
  const reviews = await prisma.review.findMany({
    where: {
      propertyId,
      status: "APPROVED",
    },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          avatar: true,
        },
      },
      booking: {
        select: {
          bookingCode: true,
          checkInDate: true,
          checkOutDate: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return reviews;
};

const deleteReview = async (reviewId: string) => {
  const review = await prisma.review.findUnique({
    where: {
      id: reviewId,
    },
  });

  if (!review) {
    throw new ApiError(status.NOT_FOUND, "Review not found");
  }

  await prisma.review.delete({
    where: {
      id: reviewId,
    },
  });

  return { message: "Review deleted successfully" };
};

const updateReview = async (
  userId: string,
  reviewId: string,
  payload: UpdateReviewPayload
) => {
  const review = await prisma.review.findUnique({
    where: {
      id: reviewId,
    },
  });

  if (!review) {
    throw new ApiError(
      status.NOT_FOUND,
      "Review not found"
    );
  }

  if (review.userId !== userId) {
    throw new ApiError(
      status.FORBIDDEN,
      "You are not authorized to update this review"
    );
  }

  if (
    payload.rating !== undefined &&
    (payload.rating < 1 || payload.rating > 5)
  ) {
    throw new ApiError(
      status.BAD_REQUEST,
      "Rating must be between 1 and 5"
    );
  }

  const result = await prisma.review.update({
    where: {
      id: reviewId,
    },
    data: {
      ...payload,
      status: "PENDING",
    },
  });

  return result;
};

export const reviewService = {
  createReview,
  getReview,
  getAllReviews,
  deleteReview,
  updateReview
};