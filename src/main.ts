import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // drop properties that are not in the DTO
      forbidNonWhitelisted: true, // and tell the client about them
      transform: true,
    }),
  );
  const port = app.get(ConfigService).get('PORT') ?? 5050;
  await app.listen(port);
  console.log(`API running at http://localhost:${port}/api/v1`);
}
await bootstrap();
