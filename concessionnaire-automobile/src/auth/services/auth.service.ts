/* eslint-disable prettier/prettier */

import { User } from 'src/user/entities/user.entity';
import { RegisterDto } from '../dto/regiter.dto';
import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/typeorm';
import { Connection } from 'typeorm';
import { Vehicule } from 'src/véhicule/entities/vehicule.entity';
import { ClientService } from 'src/client/services/client.service';
import { VehiculeService } from 'src/véhicule/services/vehicule.service';

@Injectable()
export class AuthService {
  constructor(private readonly clientService: ClientService, private vehicleService: VehiculeService) { }


  async register(registrationDto: RegisterDto) {

    const { firstName, lastName, email, numtel, TypeImm, NumImm, Numchassis } = registrationDto;
    const createdClient = await this.clientService.createClient({ firstName, lastName, email, numtel });

    const createdVehicle = await this.vehicleService.create({ TypeImm, NumImm, Numchassis })



    // const user = await User.create({ firstName,lastName,email,password });

    // const vehicle = await Vehicule.create({ typImm,NumImm,Numchassis });

    // return { message: 'User and vehicle registered successfully', user, vehicle };
  }


}
