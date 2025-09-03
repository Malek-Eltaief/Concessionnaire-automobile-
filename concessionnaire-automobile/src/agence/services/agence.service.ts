/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Agence } from '../entities/agence.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AgenceService {
    constructor(
        @InjectRepository(Agence)
        private agencesRepository: Repository<Agence>,
      ) {}
   
      // findAll(): Promise<Agence[]> {
      //   return this.agencesRepository.find();
      // }
    
      // findOne(id: number): Promise<Agence | null> {
      //   return this.agencesRepository.findOneBy({ id });
      // }
    
      // async remove(id: number): Promise<void> {
      //   await this.agencesRepository.delete(id);
      // }
}
