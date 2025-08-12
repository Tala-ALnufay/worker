import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';// نستورد TypeOrmModule عشان نربط بين ال nest مع postegres عن طريق TypeOrmModule
import { ConfigModule } from '@nestjs/config'; // تفرأ من .env 
//import { User } from './user.entity';
//import { UsersService } from './users.service';
//import { UsersController } from './users.controller';
import { UsersModule } from './users/users.module'; // تأكدي من المسار الصحيح
import { BullModule } from '@nestjs/bull';
//import { WorkerModule } from './users-worker/worker.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // لقراءة env variables
    TypeOrmModule.forRoot({ // الاتصال بال DB
      type: 'postgres', 
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432',10),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true, // يخلي TypeOrm يقرأ كل ال entity
      synchronize: true, // يخلي TypeOrm تنشئ الجدول بناء ع ال
    }),
     BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
        // password: process.env.REDIS_PASSWORD, // لو عندك باسورد
      },
    }),
       UsersModule,    // الموديول اللي راح يضيف الـ jobs على الكيو
  
  ],
 
})
export class AppModule {}
