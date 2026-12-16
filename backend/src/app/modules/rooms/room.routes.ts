import { Router } from 'express';
import auth from '../../middlewares/auth';
import { validateRequest } from '../../middlewares/validateRequest';
import { createRoomSchema, updateRoomSchema } from './room.validation';
import { upload } from '../../middlewares/upload';
import { RoomController } from './room.controller';

const router = Router();

// Protected routes - auth middleware verifies JWT and user exists
// Public routes for listing and getting single room
router.get('/', RoomController.getAllRooms);
router.get('/:id', RoomController.getSingleRoom);

// Admin routes - additionally requires ADMIN role
// Create room - requires authentication, multipart/form-data with images
router.post(
  '/',
  auth(),
  upload.array('images', 10), // Allow up to 10 images
  validateRequest(createRoomSchema),
  RoomController.createRoom
);

// Update room - requires authentication, multipart/form-data
router.patch(
  '/:id',
  auth(),
  upload.array('images', 10), // Allow up to 10 images
  validateRequest(updateRoomSchema),
  RoomController.updateRoom
);

// Delete room - requires ADMIN role
router.delete(
  '/:id',
  auth('ADMIN'),
  RoomController.deleteRoom
);

export const RoomRoutes = router;