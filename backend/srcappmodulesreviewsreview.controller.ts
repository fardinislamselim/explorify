import { Request, Response } from 'express'
import { catchAsync } from '../../utils/catchAsync'
import { sendResponse } from '../../utils/sendResponse'
import { ReviewService } from './review.service'
import { IAuthUser } from '../../types/express'
import { IReviewFilterRequest } from './review.interface'
import { MESSAGES } from '../../constants/messages'

import status from 'http-status'

const HTTP_OK = status.OK
const HTTP_CREATED = status.CREATED

const createReview = async (req: Request, res: Response) => {
  try {
    const user = req.user as IAuthUser
    const payload = req.body
    const result = await ReviewService.createReview(user.userId, payload)
    sendResponse(res, {
      success: true,
      statusCode: HTTP_CREATED,
      message: MESSAGES.COMMON.CREATED,
      data: result
    })
  } catch (error) {
    next(error)
  }
}

const getReviewsByRoom = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as IAuthUser
  const { roomId } = req.params
  const query = req.query as unknown as IReviewFilterRequest

  const result = await ReviewService.getReviewsByRoom(roomId, user, query)

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.FETCHED,
    data: result.reviews,
    meta: {
      averageRating: result.averageRating,
      totalReviews: result.totalReviews,
      page: result.page,
      limit: result.limit,
      totalPage: result.totalPage
    }
  })
}

const getAllReviews = async (req: Request, res: Response) => {
  try {
    const user = req.user as IAuthUser
    const query = req.query as unknown as IReviewFilterRequest
    const result = await ReviewService.getAllReviews(user, query)
    sendResponse(res, {
      success: true,
      statusCode: HTTP_OK,
      message: MESSAGES.COMMON.FETCHED,
      data: result.reviews,
      meta: {
        averageRating: result.averageRating,
        totalReviews: result.totalReviews,
        page: result.page,
        limit: result.limit,
        totalPage: result.totalPage
      }
    })
  } catch (error) {
    next(error)
  }
}

const updateOwnReview = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as IAuthUser
  const { id } = req.params
  const payload = req.body

  const result = await ReviewService.updateOwnReview(id, user.userId, payload)

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.UPDATED,
    data: result
  })
}

const replyToReview = async (req: Request, res: Response) => {
  try {
    const user = req.user as IAuthUser
    const { id } = req.params
    const payload = req.body
    const result = await ReviewService.replyToReview(id, payload)
    sendResponse(res, {
      success: true,
      statusCode: HTTP_OK,
      message: MESSAGES.COMMON.UPDATED,
      data: result
    })
  } catch (error) {
    next(error)
  }
}

const deleteReview = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as IAuthUser
  const { id } = req.params

  const result = await ReviewService.deleteReview(id, user)

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.DELETED,
    data: result
  })
}

export const ReviewController = {
  createReview,
  getReviewsByRoom,
  getAllReviews,
  updateOwnReview,
  replyToReview,
  deleteReview
}
