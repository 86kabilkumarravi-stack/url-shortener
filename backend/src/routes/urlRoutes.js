import { Router } from 'express';
import { create, getOne, list, remove, update, getAnalytics } from '../controllers/urlController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

export const urlRouter = Router();

urlRouter.use(requireAuth);

urlRouter.post('/', create);
urlRouter.get('/', list);
urlRouter.get('/:id', getOne);
urlRouter.put('/:id', update);
urlRouter.delete('/:id', remove);
urlRouter.get('/:id/analytics', getAnalytics);
