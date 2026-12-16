import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { ApiError } from '../../errors/ApiError';
import { catchAsync } from '../../utils/catchAsync';
import { sendResponse } from '../../utils/sendResponse';
import { reportService } from './reports.service';

const requireUser = (req: Request) => {
  if (!req.user) throw new ApiError(httpStatus.UNAUTHORIZED, 'User is not authenticated');
  return req.user;
};

const createReport = catchAsync(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const result = await reportService.createReport(user.userId, req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Report submitted successfully',
    data: result,
  });
});

const getMyReports = catchAsync(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const result = await reportService.getMyReports(user.userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Reports fetched successfully',
    data: result,
  });
});

const getAllReports = catchAsync(async (req: Request, res: Response) => {
  const result = await reportService.getAllReports({
    status: typeof req.query.status === 'string' ? (req.query.status as never) : undefined,
    priority: typeof req.query.priority === 'string' ? (req.query.priority as never) : undefined,
    category: typeof req.query.category === 'string' ? (req.query.category as never) : undefined,
  });

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Reports fetched successfully',
    data: result,
  });
});

const getReport = catchAsync(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const reportId = req.params.reportId;
  if (typeof reportId !== 'string') throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid report ID');

  const result = await reportService.getReport(reportId, user.userId, user.role);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Report fetched successfully',
    data: result,
  });
});

const updateReport = catchAsync(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const reportId = req.params.reportId;
  if (typeof reportId !== 'string') throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid report ID');

  const result = await reportService.updateReport(reportId, user.userId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Report updated successfully',
    data: result,
  });
});

const updateReportByAdmin = catchAsync(async (req: Request, res: Response) => {
  requireUser(req);
  const reportId = req.params.reportId;
  if (typeof reportId !== 'string') throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid report ID');

  const result = await reportService.updateReportByAdmin(reportId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Report updated successfully',
    data: result,
  });
});

const deleteReport = catchAsync(async (req: Request, res: Response) => {
  const user = requireUser(req);
  const reportId = req.params.reportId;
  if (typeof reportId !== 'string') throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid report ID');

  const result = await reportService.deleteReport(reportId, user.userId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Report deleted successfully',
    data: result,
  });
});

export const reportController = {
  createReport,
  getMyReports,
  getAllReports,
  getReport,
  updateReport,
  updateReportByAdmin,
  deleteReport,
};

export const reportsController = reportController;