/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Service } from '../entities/service.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ServiceService {
    constructor(
        @InjectRepository(Service)
        private servicesRepository: Repository<Service>,
      ) {}
   
      findAll(): Promise<Service[]> {
        return this.servicesRepository.find();
      }
    
      findOne(id: number): Promise<Service | null> {
        return this.servicesRepository.findOneBy({ id });
      }
    
      async remove(id: number): Promise<void> {
        await this.servicesRepository.delete(id);
      }
}
