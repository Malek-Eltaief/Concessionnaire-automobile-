/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Client } from '../entities/client.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientRepository } from '../repositories/client.repository';
import { CreateClientDao } from 'src/auth/dao/create-client.dao';

@Injectable()
export class ClientService {
    constructor(
        @InjectRepository(Client)
        private clientsRepository: ClientRepository,
      ) {}

      async createClient(createClientDao: CreateClientDao){
        return this.clientsRepository.save(this.clientsRepository.create(createClientDao))
      }
   
     async findAll() {
        return this.clientsRepository.find();
      }
    
      async getClientById(id: string) {
        return this.clientsRepository.getClientById(id);
      }
    
      async remove(id: string) {
        await this.clientsRepository.delete(id);
      }
}
