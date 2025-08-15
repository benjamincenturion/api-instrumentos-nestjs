import { IsString, IsNumber } from 'class-validator';

export class CreateInstrumentoDto {
  @IsString()
  nombre!: string;

  @IsString()
  descripcion!: string;

  @IsNumber()
  precio! : number;
}
