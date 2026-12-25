import { Router } from 'express';
import {
  getMessages,
  createMessage,
  updateMessage,
  deleteMessage,
} from '../controllers/messages.controller.js';

const router = Router();

router.get('/', getMessages);
router.post('/', createMessage);
router.patch('/:id', updateMessage);
router.put('/:id', updateMessage);
router.delete('/:id', deleteMessage);

export default router;
