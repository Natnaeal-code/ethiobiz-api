
import {
  Injectable,
  ConflictException,
} from '@nestjs/common';
import * as argon2 from 'argon2';

import { UsersRepository } from './users.repository.js';
import { User } from './user.interface.js';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  findByEmail(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  findById(id: number) {
    return this.usersRepository.findById(id);
  }

  create(user: Omit<User, 'id'>) {
    return this.usersRepository.create(user);
  }

  findAll() {
    return this.usersRepository.findAll();
  }

  async createEmployee(
    name: string,
    email: string,
    password: string,
  ) {
    const existingUser = this.findByEmail(email);

    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    const passwordHash = await argon2.hash(password);

    const newUser = this.create({
      name,
      email,
      passwordHash,
      role: 'employee',
    });

    return {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    };
  }
}
