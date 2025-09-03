/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Vehicule } from '../entities/vehicule.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateVehicleDao } from 'src/auth/dao/create-vehicule.dao';



@Injectable()
export class VehiculeService {
  constructor(
    @InjectRepository(Vehicule)
    private vehiculesRepository: Repository<Vehicule>,
  ) {}
  findOne(id: number): Promise<Vehicule | null> {
    return this.vehiculesRepository.findOneById(id);
  }
  async create(createVehicleDao: CreateVehicleDao) {
    return this.vehiculesRepository.save(this.vehiculesRepository.create(createVehicleDao));
  }
  
}
