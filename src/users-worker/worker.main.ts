// src/users-worker/worker.main.ts
import { NestFactory } from '@nestjs/core';
import { WorkerModule } from './worker.module';

async function bootstrap() {
  // تشغيل الوركر كـ Application Context (بدون HTTP)
  await NestFactory.createApplicationContext(WorkerModule);
  console.log('Worker started and listening to queues...');
  // ملاحظة: لا تغلق التطبيق—لا تعمل app.close()—عشان يضل يستهلك الـ Jobs
}
bootstrap().catch((error) => {
  console.error('Worker bootstrap error:', error);
  process.exit(1);
});
