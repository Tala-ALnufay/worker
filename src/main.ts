// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = Number(process.env.PORT) || 4001;
  await app.listen(PORT, '0.0.0.0'); // يضمن الاستماع على IPv4
  const url = await app.getUrl();    // يطلع العنوان الحقيقي
  console.log('API running on', url);
}
bootstrap();
  




