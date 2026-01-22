import { Request, Response } from 'express';
import { TransferService } from '../services/TransferService';

class TransferController {
  async handle(request: Request, response: Response) {
    const { senderId, receiverId, amount } = request.body;

    const transferService = new TransferService();

    const transfer = await transferService.execute({
      senderId,
      receiverId,
      amount,
    });

    return response.status(201).json(transfer);
  }
}

export { TransferController };
