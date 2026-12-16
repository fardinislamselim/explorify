import { Request, Response } from "express";

import httpStatus from "http-status";
import { reviewService } from "./review.service";
import { sendResponse } from "../../utils/sendResponse";
import { catchAsync } from "../../utils/catchAsync";
import { ApiError } from "../../errors/ApiError";

const createReview = catchAsync(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new  ApiError(httpStatus.UNAUTHORIZED, "User is not authenticated");
    }

    const result = await reviewService.createReview(
      req.user.userId,
      req.body
    );

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Review created successfully",
      data: result,
    });
  }
);

const getReview = catchAsync(async (req: Request, res: Response) => {

 const reviewId = req.params.reviewId;

   if (typeof reviewId !== "string") {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid review ID"
      );
    }
  const result = await reviewService.getReview(reviewId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "crud fetch successfully",
    data: result,
  });
});
const getAllReview = catchAsync(async (req: Request, res: Response) => {

 const propertyId = req.params.propertyId;

   if (typeof propertyId !== "string") {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid review ID"
      );
    }
  const result = await reviewService.getAllReviews(propertyId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "crud fetch successfully",
    data: result,
  });
});

const updateReview = catchAsync(async (req: Request, res: Response) => {
  const result = await reviewService.updateReview(
    req.user?.userId as string,
    req.user?.reviewId ,
    req.body,
  )
   sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "crud fetch successfully",
    data: result,
  });


})

const deleteReview = catchAsync(async (req: Request, res: Response) => {
  const result = await reviewService.deleteReview(
    req.user?.reviewId as string
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Review deleted successfully",
    data: result,
  });
});

export const reviewController = {
  createReview,
  getReview,
  getAllReview,
  updateReview,
  deleteReview
};