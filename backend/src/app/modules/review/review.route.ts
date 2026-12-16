import { Router } from 'express';
import { reviewController } from './review.controller';
import { reviewValidation } from './review.validation';
import auth from '../../middlewares/auth';
import { validateRequest } from '../../middlewares/validateRequest';

const router = Router();

router.post(
  '/',
  auth('GUEST'),
  validateRequest(reviewValidation.createReview),
  reviewController.createReview,
);

router.get('/:reviewId', auth('GUEST'), reviewController.getReview);
router.get('/:propertyId', auth('GUEST'), reviewController.getAllReview);

router.patch(
  '/:reviewId',
  auth('GUEST'),
  validateRequest(reviewValidation.updateReview),
  reviewController.updateReview,
);
router.delete('/:reviewId', auth('GUEST'), reviewController.deleteReview);

export const reviewRoutes = router;
