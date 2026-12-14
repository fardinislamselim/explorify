import { Router } from 'express';
import auth from '../../middlewares/auth';
import { UserController } from './users.controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { updateMyProfileSchema, updateUserRoleOrStatusSchema } from './users.validation';

const router = Router();

// Protected routes - auth middleware verifies JWT and user exists
router.get('/me', auth(), UserController.getMyProfile);
router.patch('/me', auth(), validateRequest(updateMyProfileSchema), UserController.updateMyProfile);

// Admin routes - additionally requires ADMIN role
router.get('/', auth('ADMIN'), UserController.getAllUsers);
router.get('/:id', auth('ADMIN'), UserController.getSingleUser);
router.patch(
  '/:id/status',
  auth('ADMIN'),
  validateRequest(updateUserRoleOrStatusSchema),
  UserController.updateUserRoleOrStatus
);

export const UserRoutes = router;