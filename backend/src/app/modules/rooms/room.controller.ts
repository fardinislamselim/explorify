import { Request, Response } from 'express';
import { catchAsync } from '../../utils/catchAsync';
import { sendResponse } from '../../utils/sendResponse';
import { RoomService } from './room.service';
import { MESSAGES } from '../../constants/messages';

const HTTP_OK = 200;
const HTTP_CREATED = 201;

const createRoom = catchAsync(async (req: Request, res: Response) => {
  const files = req.files as Express.Multer.File[] | undefined;
  const room = await RoomService.createRoom(req.body, files);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_CREATED,
    message: MESSAGES.COMMON.CREATED,
    data: room,
  });
});

const getAllRooms = catchAsync(async (req: Request, res: Response) => {
  const result = await RoomService.getAllRooms(req.query);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.FETCHED,
    data: result.data,
    meta: result.meta,
  });
});

const getSingleRoom = catchAsync(async (req: Request, res: Response) => {
  const room = await RoomService.getSingleRoom(String(req.params.id));

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.FETCHED,
    data: room,
  });
});

const updateRoom = catchAsync(async (req: Request, res: Response) => {
  const files = req.files as Express.Multer.File[] | undefined;
  const room = await RoomService.updateRoom(
    String(req.params.id),
    req.body,
    files
  );

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.UPDATED,
    data: room,
  });
});

const deleteRoom = catchAsync(async (req: Request, res: Response) => {
  const room = await RoomService.deleteRoom(String(req.params.id));

  sendResponse(res, {
    success: true,
    statusCode: HTTP_OK,
    message: MESSAGES.COMMON.DELETED,
    data: room,
  });
});

export const RoomController = {
  createRoom,
  getAllRooms,
  getSingleRoom,
  updateRoom,
  deleteRoom,
};
