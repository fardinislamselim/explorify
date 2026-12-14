import { config } from '../../config';
import { IHealthStatus } from './health.interface';

const getHealthStatus = (): IHealthStatus => {
  return {
    status: 'UP',
    uptime: Number(process.uptime().toFixed(2)),
    timestamp: new Date().toISOString(),
    environment: config.env,
  };
};

export const HealthService = {
  getHealthStatus,
};
