import { Router } from 'express';
import { TransferController } from '../controllers/TransferController';

const transferRoutes = Router();

const transferController = new TransferController();

transferRoutes.post('/', (req, res) => {
  return transferController.handle(req, res);
});

export { transferRoutes };
