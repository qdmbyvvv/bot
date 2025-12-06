import { IsOptional, IsNumber, Min } from 'class-validator';

export class UpdateBotDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  correct?: number;  

  @IsOptional()
  @IsNumber()
  @Min(0)
  total?: number;    // javob berilgan savollar soni
}
