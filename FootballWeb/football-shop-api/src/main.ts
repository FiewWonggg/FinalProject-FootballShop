import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: 'http://localhost:5173', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  // ไฟล์ในโฟลเดอร์ 'uploads' จะเข้าถึงได้ผ่าน URL /uploads/ชื่อไฟล์.png
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/', // กำหนด prefix ให้กับ URL ที่ใช้เรียกรูปภาพ
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
