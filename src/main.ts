import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar validación global para DTOs
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(3000);
  console.log('Servidor escuchando en http://localhost:3000');
}
bootstrap();
