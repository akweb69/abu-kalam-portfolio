import express from 'express';
import {
  getTrackedProjects,
  createTrackedProject,
  updateTrackedProject,
  addPayment,
  deletePayment,
  addWorkUpdate,
  deleteWorkUpdate,
  deleteTrackedProject,
} from '../controllers/tracker.controller.js';

const router = express.Router();

router.get('/', getTrackedProjects);
router.post('/', createTrackedProject);
router.put('/:id', updateTrackedProject);
router.post('/:id/payments', addPayment);
router.delete('/:id/payments/:paymentId', deletePayment);
router.post('/:id/updates', addWorkUpdate);
router.delete('/:id/updates/:updateId', deleteWorkUpdate);
router.delete('/:id', deleteTrackedProject);

export default router;
