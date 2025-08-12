import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';
import { User } from './user.entity';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
//import { UserRepository } from './user.repository'; 
//import { EmailModule } from '../email/email.module'; // <-- أضف هذا
@Module({
  imports: [TypeOrmModule.forFeature([User]),  BullModule.registerQueue({ name: 'emails' }),], // تعريف ال queue 
  providers: [UsersService], // create user مسؤول عن 
  controllers: [UsersController], // مسؤول عن ال post/Get
   exports: [UsersService], 
})
export class UsersModule {}
