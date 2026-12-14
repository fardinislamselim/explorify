import { NextFunction, Request, Response } from 'express';
import status from 'http-status';
import jwt from 'jsonwebtoken';
import { IAuthUser } from '../../types/express';
import { config } from '../config';
import { MESSAGES } from '../constants/messages';
import { ApiError } from '../errors/ApiError';
import { prisma } from '../lib/prisma';
import { catchAsync } from '../utils/catchAsync';

const auth = (...userRoles: string[]) => {
  return catchAsync(async (req: Request, _res: Response, next: NextFunction) => {
    const token = req?.headers?.authorization?.split(' ')[1];

    if (!token) {
      throw new ApiError(status.UNAUTHORIZED, MESSAGES.AUTH.UNAUTHORIZED);
    }

    let decoded: IAuthUser;
    try {
      decoded = jwt.verify(token, config.jwt_access_secret) as IAuthUser;
    } catch {
      throw new ApiError(status.UNAUTHORIZED, MESSAGES.AUTH.TOKEN_INVALID);
    }

    const { role, userId } = decoded;

    const isUserExist = await prisma.user.findFirst({
      where: {
        id: userId,
        isDeleted: false,
      },
      include: {
        verification: true,
      },
    });

    if (!isUserExist) {
      throw new ApiError(status.NOT_FOUND, MESSAGES.AUTH.USER_NOT_FOUND);
    }

    if (userRoles.length && !userRoles.includes(role)) {
      throw new ApiError(status.FORBIDDEN, MESSAGES.AUTH.ACCESS_DENIED);
    }

    if (isUserExist.status === 'blocked') {
      throw new ApiError(status.UNAUTHORIZED, MESSAGES.AUTH.ACCOUNT_BLOCKED);
    }

    if (isUserExist.isDeleted) {
      throw new ApiError(status.UNAUTHORIZED, MESSAGES.AUTH.ACCOUNT_DELETED);
    }

    if (!isUserExist.verification?.status) {
      throw new ApiError(status.UNAUTHORIZED, MESSAGES.AUTH.ACCOUNT_NOT_VERIFIED);
    }

    req.user = decoded;
    next();
  });
};

export default auth;
