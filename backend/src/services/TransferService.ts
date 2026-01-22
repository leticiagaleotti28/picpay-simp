import axios from 'axios';
import { prisma } from '../database/prismaClient';
import { UserRepository } from '../repositories/UserRepository';
import { AppError } from '../utils/AppError';

interface TransferDTO {
  senderId: string;
  receiverId: string;
  amount: number;
}

class TransferService {
  async execute({ senderId, receiverId, amount }: TransferDTO) {
    const userRepository = new UserRepository();

    if (amount <= 0) {
      throw new AppError('Valor inválido', 400);
    }

    const sender = await userRepository.findById(senderId);
    const receiver = await userRepository.findById(receiverId);

    if (!sender || !receiver) {
      throw new AppError('Usuário não encontrado', 404);
    }

    if (sender.type === 'MERCHANT') {
      throw new AppError('Lojistas não podem realizar transferências', 403);
    }

    if (sender.balance < amount) {
      throw new AppError('Saldo insuficiente', 400);
    }

    // 🔐 AUTORIZADOR EXTERNO
    let authorized = false;

    try {
      const authorization = await axios.get(
        'https://util.devi.tools/api/v2/authorize'
      );

      authorized = authorization.data?.data?.authorization === true;
    } catch (error) {
      throw new AppError('Serviço de autorização indisponível', 503);
    }

    if (!authorized) {
      throw new AppError('Transferência não autorizada', 403);
    }

    // 🔁 TRANSAÇÃO (OU TUDO OU NADA)
    const transfer = await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: senderId },
        data: {
          balance: { decrement: amount },
        },
      });

      await tx.user.update({
        where: { id: receiverId },
        data: {
          balance: { increment: amount },
        },
      });

      const newTransfer = await tx.transfer.create({
        data: {
          senderId,
          receiverId,
          amount,
        },
      });

      return newTransfer;
    });

    // 🔔 NOTIFICAÇÃO (não quebra a transação)
    axios.post('https://util.devi.tools/api/v1/notify').catch(() => {
      console.log('Falha ao enviar notificação');
    });

    return transfer;
  }
}

export { TransferService };
