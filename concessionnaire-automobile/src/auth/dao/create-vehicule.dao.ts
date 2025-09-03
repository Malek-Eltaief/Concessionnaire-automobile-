/* eslint-disable prettier/prettier */
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { TypeImmatriculation } from '../types/type-immatriculation.enum';

export class CreateVehicleDao {

  @IsString()
  @IsNotEmpty()
  NumImm: string;

  @IsString()
  @IsNotEmpty()
  Numchassis: string;

  @IsNotEmpty()
  @IsEnum(TypeImmatriculation)
  TypeImm: TypeImmatriculation;
}
