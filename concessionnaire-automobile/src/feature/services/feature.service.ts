/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Feature } from '../entities/feature.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FeatureService {
    constructor(
        @InjectRepository(Feature)
        private featuresRepository: Repository<Feature>,
      ) {}
   
      findAll(): Promise<Feature[]> {
        return this.featuresRepository.find();
      }
    
      findOne(id: number): Promise<Feature | null> {
        return this.featuresRepository.findOneBy({ id });
      }
    
      async remove(id: number): Promise<void> {
        await this.featuresRepository.delete(id);
      }
}
