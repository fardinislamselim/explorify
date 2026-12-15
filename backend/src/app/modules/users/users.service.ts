import { prisma } from '../../lib/prisma';
import { MESSAGES } from '../../constants/messages';
import { ApiError } from '../../errors/ApiError';
import { updateMyProfileSchema, profileCompletionSchema, updateUserRoleOrStatusSchema } from './users.validation';
import { z } from 'zod';

const getMyProfile = async (userId: string) => {
  const user = await prisma.user.findFirst({
    where: { id: userId, isDeleted: false },
    include: {
      verification: true,
    },
  });

  if (!user) {
    throw new ApiError(404, MESSAGES.AUTH.USER_NOT_FOUND);
  }

  return user;
};

const updateMyProfile = async (userId: string, payload: z.infer<typeof updateMyProfileSchema>['body']) => {
  const user = await prisma.user.findFirst({
    where: { id: userId, isDeleted: false },
  });

  if (!user) {
    throw new ApiError(404, MESSAGES.AUTH.USER_NOT_FOUND);
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: payload,
  });

  return updatedUser;
};

export const isProfileCompleted = (payload: {
  fullName?: string;
  phone?: string;
  address?: string;
  nidOrPassport?: string;
}): boolean => {
  const coreFields = [payload.fullName, payload.phone, payload.address, payload.nidOrPassport];
  return coreFields.every((field) => field && field.trim().length > 0);
};

const updateUserProfile = async (userId: string, avatarUrl: string | undefined, payload: z.infer<typeof profileCompletionSchema>['body']) => {
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      ...payload,
      avatar: avatarUrl,
      isProfileCompleted: isProfileCompleted(payload),
    },
  });

  const { passwordHash: _password, ...userWithoutSensitive } = updatedUser;

  return userWithoutSensitive;
};

// Keep existing functions for backward compatibility
const getAllUsers = async (
  page: number = 1,
  limit: number = 10,
  role?: string,
  status?: string
) => {
  const skip = (page - 1) * limit;

  const whereConditions: any = {
    isDeleted: false,
  };

  if (role) {
    whereConditions.role = role;
  }

  if (status) {
    whereConditions.status = status;
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where: whereConditions,
      skip,
      take: limit,
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        role: true,
        status: true,
        isDeleted: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.user.count({ where: whereConditions }),
  ]);

  const meta = {
    page,
    limit,
    total,
    totalPage: Math.ceil(total / limit),
  };

  return { users, meta } as const;
};

const getSingleUser = async (id: string) => {
  const userId = Array.isArray(id) ? id[0] : id;

  const user = await prisma.user.findFirst({
    where: { id: userId, isDeleted: false },
  });

  if (!user) {
    throw new ApiError(404, MESSAGES.AUTH.USER_NOT_FOUND);
  }

  return user;
};

const updateUserRoleOrStatus = async (id: string, payload: z.infer<typeof updateUserRoleOrStatusSchema>['body']) => {
  const userId = Array.isArray(id) ? id[0] : id;

  const user = await prisma.user.findFirst({
    where: { id: userId, isDeleted: false },
  });

  if (!user) {
    throw new ApiError(404, MESSAGES.AUTH.USER_NOT_FOUND);
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: payload,
  });

  return updatedUser;
};

export const UserService = {
  getMyProfile,
  updateMyProfile,
  updateUserProfile,
  getAllUsers,
  getSingleUser,
  updateUserRoleOrStatus,
};