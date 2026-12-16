import { Router } from 'express';
import auth from '../../middlewares/auth';
import { validateRequest } from '../../middlewares/validateRequest';
import { reportController } from './reports.controller';
import { reportValidation } from './reports.validation';

const router = Router();

router.post(
  '/',
  auth('GUEST'),
  validateRequest(reportValidation.createReport),
  reportController.createReport,
);

router.get('/my-reports', auth(), reportController.getMyReports);
router.get(
  '/',
  auth('ADMIN', 'MANAGER', 'STAFF'),
  reportController.getAllReports,
);
router.get('/:reportId', auth(), reportController.getReport);

router.patch(
  '/:reportId',
  auth('GUEST'),
  validateRequest(reportValidation.updateReport),
  reportController.updateReport,
);

router.patch(
  '/:reportId/admin',
  auth('ADMIN', 'MANAGER', 'STAFF'),
  validateRequest(reportValidation.updateReportByAdmin),
  reportController.updateReportByAdmin,
);

router.delete('/:reportId', auth('GUEST'), reportController.deleteReport);

export const reportRoutes = router;
export const reportsRoutes = router;