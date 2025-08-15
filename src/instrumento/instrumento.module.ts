import { Module } from '@nestjs/common';
import { InstrumentoService } from './instrumento.service';
import { InstrumentoController } from './instrumento.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [InstrumentoController],
  providers: [InstrumentoService, PrismaService],
})
export class InstrumentoModule {}