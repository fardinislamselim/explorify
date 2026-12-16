import { Router } from 'express';
import { authRoutes } from '../modules/auth/auth.route';
import { healthRoutes } from '../modules/health/health.route';
import { reviewRoutes } from '../modules/review/review.route';

const router = Router();

interface IModuleRoute {
  path: string;
  route: Router;
}

const moduleRoutes: IModuleRoute[] = [
  {
    path: '/health',
    route: healthRoutes,
  },
  {
    path: '/auth',
    route: authRoutes,
  },
  {
    path: '/reviews',
    route: reviewRoutes,
  }
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
