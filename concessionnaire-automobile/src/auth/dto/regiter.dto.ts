/* eslint-disable prettier/prettier */
import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { TypeImmatriculation } from '../types/type-immatriculation.enum';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  email: string;

  @IsNumber()
  @IsNotEmpty()
numtel:number

@IsEnum(TypeImmatriculation)
@IsNotEmpty()
TypeImm: TypeImmatriculation;

 @IsNotEmpty()
 @IsString()
 NumImm: string;

 @IsString()
 @IsNotEmpty()
 Numchassis: string;
  }