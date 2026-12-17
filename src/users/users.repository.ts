import { Injectable } from '@nestjs/common';
import { User } from './user.interface.js';

@Injectable()
export class UsersRepository {
  private users: User[] = [];

  findByEmail(email: string): User | undefined {
  return this.users.find((user) => user.email === email);
}
findById(id: number): User | undefined {
  return this.users.find((user) => user.id === id);
}
create(user: Omit<User, 'id'>): User {
  const newUser: User = {
    id: this.users.length + 1,
    ...user,
  };

  this.users.push(newUser);
  return newUser;
}
findAll(): User[] {
  return this.users;
}
}