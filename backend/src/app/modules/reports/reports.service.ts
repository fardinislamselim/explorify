import httpStatus from 'http-status';
import { ApiError } from '../../errors/ApiError';
import { prisma } from '../../lib/prisma';
import { removeUndefinedValues } from './reports.utils';

type CreateReportPayload = {
  propertyId?: string;
  bookingId?: string;
  reportedUserId?: string;
  category:
    | 'SERVICE'
    | 'STAFF_BEHAVIOR'
    | 'ROOM_ISSUE'
    | 'CLEANLINESS'
    | 'BOOKING_ISSUE'
    | 'PAYMENT_ISSUE'
    | 'FACILITY_ISSUE'
    | 'PROPERTY_ISSUE'
    | 'OTHER';
  subject: string;
  description: string;
  images?: string[];
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
};

type UpdateReportPayload = {
  propertyId?: string | null;
  bookingId?: string | null;
  reportedUserId?: string | null;
  category?: CreateReportPayload['category'];
  subject?: string;
  description?: string;
  images?: string[];
};

type AdminUpdatePayload = {
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status?: 'PENDING' | 'UNDER_REVIEW' | 'RESOLVED' | 'REJECTED' | 'CLOSED';
  assignedToId?: string | null;
  adminNote?: string | null;
  resolution?: string | null;
};

const reportInclude = {
  reporter: {
    select: { id: true, fullName: true, email: true, avatar: true },
  },
  property: {
    select: { id: true, name: true, slug: true, city: true },
  },
  booking: {
    select: { id: true, bookingCode: true, checkInDate: true, checkOutDate: true },
  },
  reportedUser: {
    select: { id: true, fullName: true, email: true, avatar: true, role: true },
  },
  assignedTo: {
    select: { id: true, fullName: true, email: true, avatar: true, role: true },
  },
};

const validateReferences = async (
  reporterId: string,
  payload: {
    propertyId?: string | null;
    bookingId?: string | null;
    reportedUserId?: string | null;
  },
): Promise<void> => {
  if (payload.propertyId) {
    const property = await prisma.property.findUnique({ where: { id: payload.propertyId } });
    if (!property) throw new ApiError(httpStatus.NOT_FOUND, 'Property not found');
  }

  if (payload.bookingId) {
    const booking = await prisma.booking.findUnique({ where: { id: payload.bookingId } });
    if (!booking) throw new ApiError(httpStatus.NOT_FOUND, 'Booking not found');
    if (booking.userId !== reporterId) {
      throw new ApiError(httpStatus.FORBIDDEN, 'You can only report your own booking');
    }
  }

  if (payload.reportedUserId) {
    const reportedUser = await prisma.user.findUnique({ where: { id: payload.reportedUserId } });
    if (!reportedUser) throw new ApiError(httpStatus.NOT_FOUND, 'Reported user not found');
  }
};

const createReport = async (reporterId: string, payload: CreateReportPayload) => {
  await validateReferences(reporterId, payload);

  return prisma.report.create({
    data: {
      reporterId,
      propertyId: payload.propertyId,
      bookingId: payload.bookingId,
      reportedUserId: payload.reportedUserId,
      category: payload.category,
      subject: payload.subject,
      description: payload.description,
      images: payload.images ?? [],
      priority: payload.priority ?? 'MEDIUM',
    },
    include: reportInclude,
  });
};

const getMyReports = async (reporterId: string) =>
  prisma.report.findMany({
    where: { reporterId },
    include: reportInclude,
    orderBy: { createdAt: 'desc' },
  });

const getAllReports = async (filters?: {
  status?: 'PENDING' | 'UNDER_REVIEW' | 'RESOLVED' | 'REJECTED' | 'CLOSED';
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  category?: CreateReportPayload['category'];
}) =>
  prisma.report.findMany({
    where: removeUndefinedValues(filters ?? {}),
    include: reportInclude,
    orderBy: [{ status: 'asc' }, { priority: 'desc' }, { createdAt: 'desc' }],
  });

const getReport = async (reportId: string, userId: string, role: string) => {
  const report = await prisma.report.findUnique({
    where: { id: reportId },
    include: reportInclude,
  });

  if (!report) throw new ApiError(httpStatus.NOT_FOUND, 'Report not found');

  const isAdmin = ['ADMIN', 'MANAGER', 'STAFF'].includes(role);
  if (!isAdmin && report.reporterId !== userId) {
    throw new ApiError(httpStatus.FORBIDDEN, 'You are not authorized to view this report');
  }

  return report;
};

const updateReport = async (
  reportId: string,
  reporterId: string,
  payload: UpdateReportPayload,
) => {
  const report = await prisma.report.findUnique({ where: { id: reportId } });
  if (!report) throw new ApiError(httpStatus.NOT_FOUND, 'Report not found');
  if (report.reporterId !== reporterId) {
    throw new ApiError(httpStatus.FORBIDDEN, 'You are not authorized to update this report');
  }
  if (report.status !== 'PENDING') {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Only pending reports can be updated');
  }

  await validateReferences(reporterId, payload);

  return prisma.report.update({
    where: { id: reportId },
    data: removeUndefinedValues(payload),
    include: reportInclude,
  });
};

const updateReportByAdmin = async (
  reportId: string,
  payload: AdminUpdatePayload,
) => {
  const report = await prisma.report.findUnique({ where: { id: reportId } });
  if (!report) throw new ApiError(httpStatus.NOT_FOUND, 'Report not found');

  if (payload.assignedToId) {
    const assignedUser = await prisma.user.findUnique({
      where: { id: payload.assignedToId },
    });
    if (!assignedUser) throw new ApiError(httpStatus.NOT_FOUND, 'Assigned user not found');
  }

  const status = payload.status;
  const resolvedAt =
    status === 'RESOLVED' || status === 'CLOSED'
      ? new Date()
      : status
        ? null
        : undefined;

  return prisma.report.update({
    where: { id: reportId },
    data: {
      ...removeUndefinedValues(payload),
      resolvedAt,
      assignedToId: payload.assignedToId === undefined ? report.assignedToId : payload.assignedToId,
    },
    include: reportInclude,
  });
};

const deleteReport = async (reportId: string, reporterId: string) => {
  const report = await prisma.report.findUnique({ where: { id: reportId } });
  if (!report) throw new ApiError(httpStatus.NOT_FOUND, 'Report not found');
  if (report.reporterId !== reporterId) {
    throw new ApiError(httpStatus.FORBIDDEN, 'You are not authorized to delete this report');
  }
  if (report.status !== 'PENDING') {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Only pending reports can be deleted');
  }

  await prisma.report.delete({ where: { id: reportId } });
  return { message: 'Report deleted successfully' };
};

export const reportService = {
  createReport,
  getMyReports,
  getAllReports,
  getReport,
  updateReport,
  updateReportByAdmin,
  deleteReport,
};

export const reportsService = reportService;