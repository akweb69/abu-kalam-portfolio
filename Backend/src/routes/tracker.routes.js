import express from 'express';
import {
  getTrackedProjects,
  createTrackedProject,
  updateTrackedProject,
  addPayment,
  updatePayment,
  deletePayment,
  addWorkUpdate,
  deleteWorkUpdate,
  addBudgetAddition,
  deleteBudgetAddition,
  addExpense,
  deleteExpense,
  deleteTrackedProject,
} from '../controllers/tracker.controller.js';

const router = express.Router();

router.get('/', getTrackedProjects);
router.post('/', createTrackedProject);
router.put('/:id', updateTrackedProject);
router.post('/:id/payments', addPayment);
router.put('/:id/payments/:paymentId', updatePayment);
router.delete('/:id/payments/:paymentId', deletePayment);
router.post('/:id/updates', addWorkUpdate);
router.delete('/:id/updates/:updateId', deleteWorkUpdate);
router.post('/:id/budget', addBudgetAddition);
router.delete('/:id/budget/:additionId', deleteBudgetAddition);
router.post('/:id/expenses', addExpense);
router.delete('/:id/expenses/:expenseId', deleteExpense);
router.delete('/:id', deleteTrackedProject);

export default router;
