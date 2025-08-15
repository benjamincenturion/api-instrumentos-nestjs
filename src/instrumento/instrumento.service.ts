import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class InstrumentoService {
  constructor(private prisma: PrismaService) {}

  create(data: Prisma.InstrumentoCreateInput) {
    return this.prisma.instrumento.create({ data });
  }

  findAll() {
    return this.prisma.instrumento.findMany();
  }

  findOne(id: number) {
    return this.prisma.instrumento.findUnique({ where: { id } });
  }

  update(id: number, data: Prisma.InstrumentoUpdateInput) {
    return this.prisma.instrumento.update({ where: { id }, data });
  }

  remove(id: number) {
    return this.prisma.instrumento.delete({ where: { id } });
  }
}
