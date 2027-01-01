import express from 'express';
import {
  getSavingsAccounts,
  createSavingsAccount,
  addSavingsEntry,
  deleteSavingsEntry,
  deleteSavingsAccount,
} from '../controllers/savings.controller.js';

const router = express.Router();

router.get('/', getSavingsAccounts);
router.post('/', createSavingsAccount);
router.post('/:id/entries', addSavingsEntry);
router.delete('/:id/entries/:entryId', deleteSavingsEntry);
router.delete('/:id', deleteSavingsAccount);

export default router;
