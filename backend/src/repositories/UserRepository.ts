import { prisma } from '../database/prismaClient';

class UserRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async findByDocument(document: string) {
    return prisma.user.findUnique({
      where: { document },
    });
  }

  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
    });
  }


  async create(data: {
    name: string;
    email: string;
    password: string;
    document: string;
    type: 'COMMON' | 'MERCHANT';
  }) {
    const user = await prisma.user.create({
      data,
      select: {
        id: true,
        name: true,
        email: true,
        document: true,
        type: true,
        balance: true,
        createdAt: true,
      },
    });

    return user;
  }

  async updateBalance(userId: string, newBalance: number) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        balance: newBalance,
      },
      select: {
        id: true,
        name: true,
        email: true,
        balance: true,
        type: true,
      },
    });
  }

}

export { UserRepository };
