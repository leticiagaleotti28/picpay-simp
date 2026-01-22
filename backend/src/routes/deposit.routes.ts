import { Router } from 'express';
import { DepositController } from '../controllers/DepositController';

const depositRoutes = Router();

const depositController = new DepositController();

depositRoutes.post('/', (req, res) => {
  return depositController.handle(req, res);
});

export { depositRoutes };
