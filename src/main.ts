import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors({
    origin: [
      'http://localhost:5174',
      'https://hotel-client-psi.vercel.app'
    ],
    credentials: true,
  });

  app.setGlobalPrefix('/api/v1', { exclude: [''] });
  app.useStaticAssets(join(__dirname, '..', 'public'));

  const port = process.env.PORT || 8080;
  await app.listen(port);
}
bootstrap();
