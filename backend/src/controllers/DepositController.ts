import { Request, Response } from 'express';
import { DepositService } from '../services/DepositService';

class DepositController {
  async handle(request: Request, response: Response) {
    const { userId, amount } = request.body;

    const depositService = new DepositService();

    const user = await depositService.execute({
      userId,
      amount,
    });

    return response.status(200).json(user);
  }
}

export { DepositController };
