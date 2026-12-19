import { Router } from 'express';
import auth from '../../middlewares/auth';
import { UserController } from './users.controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { updateMyProfileSchema, updateUserRoleOrStatusSchema, profileCompletionSchema } from './users.validation';
import { upload } from '../../middlewares/upload';

const router = Router();

// Protected routes - auth middleware verifies JWT and user exists
router.get('/me', auth(), UserController.getMyProfile);
router.patch('/me', auth(), validateRequest(updateMyProfileSchema), UserController.updateMyProfile);

// Profile completion route - PATCH /api/v1/users/profile
router.patch(
  '/profile',
  auth(),
  upload.single('avatar'),
  validateRequest(profileCompletionSchema),
  UserController.updateUserProfile
);

// Staff management routes - ADMIN and MANAGER manage users/staff
router.get('/', auth('ADMIN', 'MANAGER'), UserController.getAllUsers);
router.get('/:id', auth('ADMIN', 'MANAGER'), UserController.getSingleUser);
router.patch(
  '/:id/status',
  auth('ADMIN', 'MANAGER'),
  validateRequest(updateUserRoleOrStatusSchema),
  UserController.updateUserRoleOrStatus
);

export const UserRoutes = router;