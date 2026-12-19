import { prisma } from '../../lib/prisma';
import { ApiError } from '../../errors/ApiError';
import { IAuthUser } from '../../types/express';
import {
  IDashboardOverview,
  IDashboardOperations,
  IRevenueReportQuery,
  IRevenueReportResponse,
  IPaymentMethodBreakdown,
} from './dashboard.interface';
import { PaymentStatus } from '@prisma/client';

function isToday(date: Date | string): boolean {
  const today = new Date();
  const checkDate = new Date(date);
  return (
    checkDate.getFullYear() === today.getFullYear() &&
    checkDate.getMonth() === today.getMonth() &&
    checkDate.getDate() === today.getDate
  );
}

function isCurrentMonth(date: Date | string): boolean {
  const checkDate = new Date(date);
  const now = new Date();
  return (
    checkDate.getFullYear() === now.getFullYear() &&
    checkDate.getMonth() === now.getMonth
  );
}

function computeAverageRating(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((a, b) => a + b, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
}

export async function getOverviewStats(): Promise<IDashboardOverview> {
  const [totalRooms, availableRooms, occupiedRooms, cleaningRooms, reservedRooms, maintenanceRooms] = await Promise.all([
    prisma.room.count({ where: {} }),
    prisma.room.count({ where: { status: 'AVAILABLE' } }),
    prisma.room.count({ where: { status: 'OCCUPIED' } }),
    prisma.room.count({ where: { status: 'CLEANING' } }),
    prisma.room.count({ where: { status: 'RESERVED' } }),
    prisma.room.count({ where: { status: 'MAINTENANCE' } }),
  ]);

  const [totalBookings, pendingBookings, confirmedBookings, checkedInBookings, checkedOutBookings, cancelledBookings] = await Promise.all([
    prisma.booking.count({ where: {} }),
    prisma.booking.count({ where: { status: 'PENDING' } }),
    prisma.booking.count({ where: { status: 'CONFIRMED' } }),
    prisma.booking.count({ where: { status: 'CHECKED_IN' } }),
    prisma.booking.count({ where: { status: 'CHECKED_OUT' } }),
    prisma.booking.count({ where: { status: 'CANCELLED' } }),
  ]);

  const now = new Date();
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const [totalRevenueResult, todayRevenueResult, currentMonthRevenueResult] = await Promise.all([
    prisma.payment.aggregate({
      where: { status: PaymentStatus.PAID },
      _sum: { amount: true },
    }),
    prisma.payment.aggregate({
      where: {
        status: PaymentStatus.PAID,
        paidAt: { gte: startOfToday },
      },
      _sum: { amount: true },
    }),
    prisma.payment.aggregate({
      where: {
        status: PaymentStatus.PAID,
        paidAt: { gte: startOfMonth },
      },
      _sum: { amount: true },
    }),
  ]);

  const totalRevenue = totalRevenueResult._sum.amount || 0;
  const todayRevenue = todayRevenueResult._sum.amount || 0;
  const currentMonthRevenue = currentMonthRevenueResult._sum.amount || 0;

  const dueAmountResult = await prisma.invoice.aggregate({
    where: {
      status: { not: 'CANCELLED' },
    },
    _sum: { dueAmount: true },
  });

  const totalDueFromInvoices = dueAmountResult._sum.dueAmount || 0;

  const ratings = await prisma.review.aggregate({
    where: { isDeleted: false },
    _avg: { rating: true },
  });

  const averageRating = ratings._avg.rating ? Math.round((ratings._avg.rating * 10) / 10) : 0;

  const totalReviews = await prisma.review.count({
    where: { isDeleted: false },
  });

  return {
    totalRooms,
    availableRooms,
    occupiedRooms,
    cleaningRooms,
    reservedRooms,
    maintenanceRooms,
    totalBookings,
    pendingBookings,
    confirmedBookings,
    checkedInBookings,
    checkedOutBookings,
    cancelledBookings,
    totalRevenue,
    todayRevenue,
    currentMonthRevenue,
    totalDueFromInvoices,
    averageRating,
    totalReviews,
  };
}

export async function getTodayOperations(): Promise<IDashboardOperations> {
  const now = new Date();
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);

  const [todayCheckIns] = await prisma.booking.findMany({
    where: {
      checkInDate: { gte: startOfToday, lte: endOfToday },
      status: 'CHECKED_IN',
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

  const [todayCheckOuts] = await prisma.booking.findMany({
    where: {
      checkOutDate: { gte: startOfToday, lte: endOfToday },
      status: 'CHECKED_OUT',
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

  return {
    todayCheckIns,
    todayCheckOuts,
    unpaidLargeBookings: [],
  };
}

export async function getRevenueReport(query: IRevenueReportQuery): Promise<IRevenueReportResponse> {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 30);

  let fromDate: Date;
  let toDate: Date;

  if (query.fromDate && query.toDate) {
    fromDate = new Date(query.fromDate);
    toDate = new Date(query.toDate);
    toDate.setHours(23, 59, 59, 999);
  } else {
    fromDate = startDate;
    toDate = endDate;
    toDate.setHours(23, 59, 59, 999);
  }

  const [payments] = await prisma.payment.findMany({
    where: {
      status: PaymentStatus.PAID,
      paidAt: { gte: fromDate, lte: toDate },
    },
    include: {
      booking: {
        select: {
          bookingCode: true,
        },
      },
    },
  });

  const totalRevenue = payments.reduce((sum, payment) => sum + (payment.amount || 0), 0);
  const transactionCount = payments.length;

  const methodMap = new Map<string, { amount: number; count: number }>();

  payments.forEach((payment) => {
    const method = payment.paymentMethod || 'UNKNOWN';
    const existing = methodMap.get(method);
    if (existing) {
      existing.amount += payment.amount || 0;
      existing.count += 1;
    } else {
      methodMap.set(method, { amount: payment.amount || 0, count: 1 });
    }
  });

  const breakdownByMethod: Array<{
    paymentMethod: string;
    amount: number;
    count: number;
  }> = [...methodMap.values()];

  return {
    totalRevenue,
    transactionCount,
    breakdownByMethod,
  };
}
