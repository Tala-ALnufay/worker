import {Inject,Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserRepository {
  constructor(
        @Inject(DataSource)  private  readonly dataSource: DataSource,
      ) {}

  private get repo() {
    return this.dataSource.getRepository(User);
  }

  create(userData: Partial<User>) {
    const user = this.repo.create(userData);
    return this.repo.save(user);
  }

  findAll() {
    return this.repo.find();
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }
}



