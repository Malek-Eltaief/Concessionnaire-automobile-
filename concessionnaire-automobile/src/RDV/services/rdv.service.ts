/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RDV } from '../entities/rdv.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RdvService {
    constructor(
        @InjectRepository(RDV)
        private rdvsRepository: Repository<RDV>,
      ) {}
   
      findAll(): Promise<RDV[]> {
        return this.rdvsRepository.find();
      }
    
      findOne(id: number): Promise<RDV | null> {
        return this.rdvsRepository.findOneBy({ id });
      }
    
      async remove(id: number): Promise<void> {
        await this.rdvsRepository.delete(id);
      }
}
