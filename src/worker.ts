// src/worker.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { EmailService } from './email/email.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const emailService = app.get(EmailService);
  await emailService.sendTest(); 
  // أو:
  // await emailService.sendWelcome('talaalotabe516@gmail.com', 'Talaal');

  await app.close();
}

bootstrap().catch((error) => {
  console.error('Worker error:', error);
  process.exit(1);
});
