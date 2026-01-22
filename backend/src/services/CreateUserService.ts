import { UserRepository } from '../repositories/UserRepository';
import { AppError } from '../utils/AppError';

interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
  document: string;
  type: 'COMMON' | 'MERCHANT';
}

class CreateUserService {
  async execute({ name, email, password, document, type }: CreateUserDTO) {
    const userRepository = new UserRepository();

    const emailExists = await userRepository.findByEmail(email);
    if (emailExists) {
      throw new AppError('Email já cadastrado', 400);
    }

    const documentExists = await userRepository.findByDocument(document);
    if (documentExists) {
      throw new AppError('Documento já cadastrado', 404);
    }

    const user = await userRepository.create({
      name,
      email,
      password,
      document,
      type,
    });

    return user;
  }
}

export { CreateUserService };
