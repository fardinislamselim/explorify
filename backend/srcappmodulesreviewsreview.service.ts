import { prisma } from '../../lib/prisma';
import { ApiError } from '../../errors/ApiError';
import status from 'http-status';
import { IAuthUser } from '../../types/express';
import {
  ICreateReviewPayload,
  IUpdateReviewPayload,
  IAdminReplyReviewPayload,
  IReviewFilterRequest,
  IReviewResponse,
} from './review.interface';
import {
  createReviewSchema,
  updateReviewSchema,
  adminReplyReviewSchema,
  reviewFilterSchema,
} from './review.validation';

function computeAverageRating(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((a, b) => a + b, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
}

export async function createReview(userId: string, payload: ICreateReviewPayload) {
  const validation = createReviewSchema.safeParse(payload);
  if (!validation.success) {
    throw new ApiError(status.BAD_REQUEST, 'Invalid review data');
  }

  const { bookingId, rating, title, comment } = validation.data;

  const booking = await prisma.booking.findFirst({
    where: {
      id: bookingId,
    },
    include: {
      room: true,
      user: true,
    },
  });

  if (!booking) {
    throw new ApiError(status.NOT_FOUND, 'Booking not found');
  }

  if (booking.userId !== userId) {
    throw new ApiError(status.FORBIDDEN, 'You do not have permission to review this booking');
  }

  if (booking.status !== 'CHECKED_OUT') {
    throw new ApiError(status.BAD_REQUEST, 'Only bookings with status CHECKED_OUT can be reviewed');
  }

  const existingReview = await prisma.review.findFirst({
    where: {
      bookingId,
    },
  });

  if (existingReview) {
    throw new ApiError(status.CONFLICT, 'Booking already has a review');
  }

  const review = await prisma.review.create({
    data: {
      bookingId,
      roomId: booking.roomId,
      userId,
      rating,
      title,
      comment,
    },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
        },
      },
      room: {
        select: {
          id: true,
          roomNumber: true,
        },
      },
    },
  });

  return review;
}

export async function getReviewsByRoom(_user: IAuthUser, query: IReviewFilterRequest) {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const skip = (page - 1) * limit;

  const whereConditions: any = {
    isDeleted: false,
  };

  if (query.rating) {
    whereConditions.rating = query.rating;
  }

  const [reviews, total] = await prisma.review.findMany({
    where: whereConditions,
    skip,
    take: limit,
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
        },
      },
      room: {
        select: {
          id: true,
          roomNumber: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  }),
  prisma.review.count({
    where: whereConditions,
  });

  const allRatings = await prisma.review.findMany({
    where: {
      isDeleted: false,
    },
    select: {
      rating: true,
    },
  });

  const averageRating = computeAverageRating(allRatings.map((r) => r.rating));

  return {
    reviews: reviews as unknown as IReviewResponse[],
    averageRating,
    totalReviews: total,
    page,
    limit,
    totalPage: Math.ceil(total / limit),
  };
}

export async function getAllReviews(_user: IAuthUser, query: IReviewFilterRequest) {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const skip = (page - 1) * limit;

  const whereConditions: any = {
    isDeleted: false,
  };

  if (query.rating) {
    whereConditions.rating = query.rating;
  }

  if (query.bookingId) {
    whereConditions.bookingId = query.bookingId;
  }

  if (query.userId) {
    whereConditions.userId = query.userId;
  }

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where: whereConditions,
      skip,
      take: limit,
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
        room: {
          select: {
            id: true,
            roomNumber: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.review.count({
      where: whereConditions,
    }),
  ]);

  return {
    reviews: reviews as unknown as IReviewResponse[],
    totalReviews: total,
    page,
    limit,
    totalPage: Math.ceil(total / limit),
  };
}

export async function updateOwnReview(id: string, userId: string, payload: IUpdateReviewPayload) {
  const validation = updateReviewSchema.safeParse(payload);
  if (!validation.success) {
    throw new ApiError(status.BAD_REQUEST, 'Invalid review data');
  }

  const existingReview = await prisma.review.findFirst({
    where: {
      id,
      userId,
    },
  });

  if (!existingReview) {
    throw new ApiError(status.NOT_FOUND, 'Review not found');
  }

  if (existingReview.isDeleted) {
    throw new ApiError(status.BAD_REQUEST, 'Review is deleted');
  }

  const review = await prisma.review.update({
    where: { id },
    data: {
      ...(payload.rating !== undefined && { rating: payload.rating }),
      ...(payload.title !== undefined && { title: payload.title }),
      ...(payload.comment !== undefined && { comment: payload.comment }),
    },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
        },
      },
      room: {
        select: {
          id: true,
          roomNumber: true,
        },
      },
    },
  });

  return review;
}

export async function replyToReview(id: string, payload: IAdminReplyReviewPayload) {
  const existingReview = await prisma.review.findFirst({
    where: { id },
  });

  if (!existingReview) {
    throw new ApiError(status.NOT_FOUND, 'Review not found');
  }

  const review = await prisma.review.update({
    where: { id },
    data: {
      adminReply: payload.adminReply,
      repliedAt: new Date(),
    },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
        },
      },
      room: {
        select: {
          id: true,
          roomNumber: true,
        },
      },
    },
  });

  return review;
}

export async function deleteReview(id: string, user: IAuthUser) {
  const existingReview = await prisma.review.findFirst({
    where: { id },
  });

  if (!existingReview) {
    throw new ApiError(status.NOT_FOUND, 'Review not found');
  }

  if (user.role === 'GUEST' && existingReview.userId !== user.userId) {
    throw new ApiError(status.FORBIDDEN, 'You do not have permission to delete this review');
  }

  const review = await prisma.review.update({
    where: { id },
    data: { isDeleted: true },
  });

  return review;
}

export const ReviewService = {
  createReview,
  getReviewsByRoom,
  getAllReviews,
  updateOwnReview,
  replyToReview,
  deleteReview,
};
