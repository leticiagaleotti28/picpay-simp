import { UserRepository } from '../repositories/UserRepository';
import { AppError } from '../utils/AppError';

interface DepositDTO {
  userId: string;
  amount: number;
}

class DepositService {
  async execute({ userId, amount }: DepositDTO) {
    const userRepository = new UserRepository();

    if (amount <= 0) {
      throw new AppError('O valor do depósito deve ser maior que zero', 400);
    }

    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }

    const updatedUser = await userRepository.updateBalance(
      userId,
      user.balance + amount
    );

    return updatedUser;
  }
}

export { DepositService };
