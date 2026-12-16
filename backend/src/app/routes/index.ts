import { Router } from 'express';
import { authRoutes } from '../modules/auth/auth.route';
import { healthRoutes } from '../modules/health/health.route';
import { UserRoutes } from '../modules/users/users.routes';
import { RoomRoutes } from '../modules/rooms/room.routes';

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
    path: '/users',
    route: UserRoutes,
  },
  {
    path: '/rooms',
    route: RoomRoutes,
  },
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
