// src/users-worker/email.processor.ts
import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';
import { Injectable, Logger } from '@nestjs/common';
import { EmailService } from '../email/email.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';


// عرف الـ payload هنا
interface WelcomePayload {
  id: number;
  email: string;
  name: string;
}

@Injectable()
@Processor('emails')
export class EmailProcessor {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(
    private readonly email: EmailService,
    @InjectRepository(User) private readonly users: Repository<User>,
  
  ) {}  

  @Process('welcome')
  async handleWelcome(job: Job<WelcomePayload>) {
    const d = job.data;
    if (!d || !d.id || !d.email || !d.name) {
      this.logger.warn('welcome: payload missing');
      return;
    }

    const user = await this.users.findOne({ where: { id: d.id } });
    if (!user) return;
    if (user.welcomeEmailSent === true) {
      this.logger.log('welcome: already sent to ' + d.email);
      return;
    }

    const res = await this.email.sendWelcome(d.email, d.name);
    if (!res || !res.ok) {
      const err = res && (res as any).error ? String((res as any).error) : 'unknown';
      this.logger.warn('welcome: send failed ' + err);
      throw new Error(err); // Bull يسوي retries
    }

    await this.users.update(user.id, { welcomeEmailSent: true });
    this.logger.log('welcome: sent to ' + d.email);
  }
}



// شغل السيرفر npm run start:dev
// شغل ال worker  npm run start:worker
/*$body = @{ email="talaalnufay+" + (Get-Random) + "@gmail.com"; name="Ta"; password="123456" } | ConvertTo-Json
$res = Invoke-RestMethod -Method POST -Uri http://localhost:4001/users -ContentType "application/json" -Body $body
$res | ConvertTo-Json -Depth 5*/

// جيبهم Invoke-RestMethod -Method GET -Uri http://localhost:4001/users | ConvertTo-Json -Depth 5
