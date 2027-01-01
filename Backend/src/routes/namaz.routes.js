import express from 'express';
import {
  getNamazLogs,
  upsertNamazDay,
  makeUpQazaPrayer,
} from '../controllers/namaz.controller.js';

const router = express.Router();

router.get('/', getNamazLogs);
router.put('/:date', upsertNamazDay);
router.patch('/:date/qaza/:waqt', makeUpQazaPrayer);

export default router;
