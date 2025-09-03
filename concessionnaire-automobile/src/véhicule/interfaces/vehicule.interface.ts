/* eslint-disable prettier/prettier */
import { TypeImmatriculation } from 'src/auth/types/type-immatriculation.enum';
import { Client } from 'src/client/entities/client.entity';

export interface IVehicle {
    id: string;

    createdAt: Date;

    updatedAt: Date;

    NumImm: string;

    Numchassis: string;

    TypeImm: TypeImmatriculation;
    client: Client | string;

    //   clientId: string;
}
