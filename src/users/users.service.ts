import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import { User } from './user.entity';
//import { EmailService } from '../email/email.service';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User) 
    private  readonly userRepository: Repository<User>,
    @InjectQueue('emails')
    private readonly emailQueue: Queue,
  ) {}

  // إنشاء مستخدم + إرسال ترحيب
  async create(userData: Partial<User>) {
    const user = this.userRepository.create(userData);
    const saved = await this.userRepository.save(user);

 // نضيف Job للترحيب إلى الكيو
    await this.emailQueue.add(
      'welcome',
      { id: saved.id, email: saved.email, name: saved.name },
      {
        jobId: 'welcome:' + String(saved.id), // يمنع التكرار
        attempts: 3,                           // يعيد المحاولة 3 مرات
        backoff: { type: 'exponential', delay: 10000 }, // انتظار بين المحاولات
        removeOnComplete: true,
        removeOnFail: false,
      },
    );

    this.logger.log('Enqueued welcome job for ' + saved.email);
    return saved;
  }

  findAll() {
    return this.userRepository.find();
  }
}
