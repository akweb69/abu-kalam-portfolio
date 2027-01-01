import express from 'express';
import {
  getSavingsAccounts,
  createSavingsAccount,
  toggleSavingsCard,
  deleteSavingsAccount,
} from '../controllers/savings.controller.js';

const router = express.Router();

router.get('/', getSavingsAccounts);
router.post('/', createSavingsAccount);
router.patch('/:id/cards/:cardId', toggleSavingsCard);
router.delete('/:id', deleteSavingsAccount);

export default router;
