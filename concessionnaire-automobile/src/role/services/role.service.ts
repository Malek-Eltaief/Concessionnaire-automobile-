/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '../entities/role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RoleService {
    constructor(
        @InjectRepository(Role)
        private rolesRepository: Repository<Role>,
      ) {}
   
      findAll(): Promise<Role[]> {
        return this.rolesRepository.find();
      }
    
      findOne(id: number): Promise<Role | null> {
        return this.rolesRepository.findOneBy({ id });
      }
    
      async remove(id: number): Promise<void> {
        await this.rolesRepository.delete(id);
      }
}
