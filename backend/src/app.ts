import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import helmet from 'helmet';
import status from 'http-status';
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

// Security & HTTP middlewares
app.use(helmet());
app.use(
  cors({
    origin: config.cors_origin,
    credentials: true,
  }),
);
app.use(morgan(config.isProduction ? 'combined' : 'dev', { stream: morganStream }));

// Parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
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
app.use('/api/v1', router);

// 404 & global error handling
app.use(notFound);
app.use(globalErrorHandler);

export default app;
