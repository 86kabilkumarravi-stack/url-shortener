import { Router } from 'express';
import { authRouter } from './authRoutes.js';
import { urlRouter } from './urlRoutes.js';

export const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/urls', urlRouter);
