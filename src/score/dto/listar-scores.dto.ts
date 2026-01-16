import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class ListarScoresDto {
  @IsString()
  @IsNotEmpty({ message: 'O token é obrigatório' })
  token: string;

  @IsString()
  @IsOptional()
  instituicao?: string;
}