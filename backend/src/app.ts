import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import status from '../src/app/utils/httpStatus';
import morgan from 'morgan';
import router from './app/routes';
import { HealthService } from './app/modules/health/health.service';
import { config } from './app/config';
import { MESSAGES } from './app/constants/messages';
import { morganStream } from './app/lib/logger';
import { globalErrorHandler } from './app/middlewares/globalErrorHandler';
import { notFound } from './app/middlewares/notFound';
import { sendResponse } from './app/utils/sendResponse';

const app: Application = express();

// Reverse proxy (Nginx / Cloudflare / Render) এর পেছনে থাকলে সঠিক IP ও secure cookie-র জন্য
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Security & HTTP middlewares
app.use(helmet());
app.use(
  cors({
    origin: config.cors_origin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  }),
);
app.use(morgan(config.isProduction ? 'combined' : 'dev', { stream: morganStream }));

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
  },
});

// Auth / OTP brute-force protection
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again after 15 minutes.',
  },
});

// Stripe webhook signature verification-এর জন্য express.json()-এর আগে raw body
app.use(
  '/api/v1/payments/webhook',
  express.raw({ type: 'application/json', limit: '2mb' }),
);

// Parsers
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());

// Root endpoint
app.get('/', (_req: Request, res: Response) => {
  const healthData = HealthService.getHealthStatus();
  sendResponse(res, {
    success: true,
    statusCode: status.OK,
    message: MESSAGES.COMMON.SERVER_RUNNING,
    data: healthData,
  });
});

// Application routes
app.use('/api/v1/auth', authLimiter);
app.use('/api/v1', apiLimiter, router);

// 404 & global error handling
app.use(notFound);
app.use(globalErrorHandler);

export default app;
