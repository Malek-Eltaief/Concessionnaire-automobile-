/* eslint-disable prettier/prettier */
import {  Repository } from "typeorm";
import { Client } from "../entities/client.entity";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ClientRepository extends Repository<Client>{

    async getClientById(id: string) {
        const query = this.createQueryBuilder('client');
        query.leftJoinAndSelect('client.vehicles', 'vehicles').where('client.id = :id' , {id});
        return query.getOne()
    }


}