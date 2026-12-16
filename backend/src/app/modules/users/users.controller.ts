import { Request, Response } from 'express';
import { catchAsync } from '../../utils/catchAsync';
import { sendResponse } from '../../utils/sendResponse';
import { UserService } from './users.service';
import { uploadToCloudinary } from '../../utils/cloudinary';
import { profileCompletionSchema } from './users.validation';
import { updateMyProfileSchema, updateUserRoleOrStatusSchema } from './users.validation';
import { isProfileCompleted } from './users.service';
import { ApiError } from '../../errors/ApiError';
import { MESSAGES } from '../../constants/messages';
import { z } from 'zod';

const HTTP_OK = 200;
const HTTP_BAD_REQUEST = 400;
const HTTP_NOT_FOUND = 404;

const getMyProfile = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;

  if (!userId) {
    throw new ApiError(HTTP_NOT_FOUND, MESSAGES.AUTH.UNAUTHORIZED);
  }

  const user = await UserService.getMyProfile(userId);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.FETCHED,
    data: user,
  });
});

const updateMyProfile = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;

  if (!userId) {
    throw new ApiError(HTTP_NOT_FOUND, MESSAGES.AUTH.UNAUTHORIZED);
  }

  const parseResult = updateMyProfileSchema.safeParse(req.body);

  if (!parseResult.success) {
    throw new ApiError(HTTP_BAD_REQUEST, MESSAGES.VALIDATION.VALIDATION_ERROR);
  }

  const user = await UserService.updateMyProfile(userId, parseResult.data.body);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.UPDATED,
    data: user,
  });
});

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const role = req.query.role as string;
  const status = req.query.status as string;

  const { users, meta } = await UserService.getAllUsers(page, limit, role, status);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.FETCHED,
    data: users,
    meta,
  });
});

const getSingleUser = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  // Ensure id is treated as string
  const userId = Array.isArray(id) ? id[0] : id;

  const user = await UserService.getSingleUser(userId);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.FETCHED,
    data: user,
  });
});

const updateUserRoleOrStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  // Ensure id is treated as string
  const userId = Array.isArray(id) ? id[0] : id;

  const parseResult = updateUserRoleOrStatusSchema.safeParse(req.body);

  if (!parseResult.success) {
    throw new ApiError(HTTP_BAD_REQUEST, MESSAGES.VALIDATION.VALIDATION_ERROR);
  }

  const user = await UserService.updateUserRoleOrStatus(userId, parseResult.data.body);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.UPDATED,
    data: user,
  });
});

const updateUserProfile = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;

  if (!userId) {
    throw new ApiError(HTTP_NOT_FOUND, MESSAGES.AUTH.UNAUTHORIZED);
  }

  let avatarUrl: string | undefined;
  if (req.file) {
    avatarUrl = await uploadToCloudinary((req.file as any).buffer, 'hostel_management/avatars');
  }

  // Build payload from body (validateRequest already parsed req.body)
  const payload: z.infer<typeof profileCompletionSchema>['body'] = {
    ...req.body,
    avatar: avatarUrl,
    isProfileCompleted: isProfileCompleted(req.body as any),
  };

  const user = await UserService.updateUserProfile(userId, avatarUrl, payload);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.UPDATED,
    data: user,
  });
});

export const UserController = {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  getSingleUser,
  updateUserRoleOrStatus,
  updateUserProfile,
};