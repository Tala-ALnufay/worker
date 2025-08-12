// src/worker/worker.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';
import { EmailService } from '../email/email.service';
import { EmailProcessor } from './email.processor';
import { User } from '../users/user.entity';

//import { UserRepository } from '../users/user.repository';
//import { UsersService } from '../users/users.service'; //  خدمة المهام
//import { UserTasksService } from './user-tasks.service';
//import { EmailModule } from '../email/email.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'toto2003',
      database: process.env.DB_NAME || 'users_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User]),
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
      },
    }),
    BullModule.registerQueue({ name: 'emails' }),
  ],
  providers: [EmailService, EmailProcessor],
})
export class WorkerModule {}
    
 

