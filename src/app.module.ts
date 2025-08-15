import { Module } from '@nestjs/common';
import { InstrumentoModule } from './instrumento/instrumento.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [InstrumentoModule],
  providers: [PrismaService],
})
export class AppModule {}
