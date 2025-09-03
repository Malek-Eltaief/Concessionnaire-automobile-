/* eslint-disable prettier/prettier */
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from 'typeorm';
import { TypeImmatriculation } from 'src/auth/types/type-immatriculation.enum';
import { Client } from 'src/client/entities/client.entity';
import { IVehicle } from '../interfaces/vehicule.interface';

@Entity()
@Unique('vehicle_identification', ['NumImm', 'Numchassis'])

export class Vehicule implements IVehicle {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
  // static create(vehiculeDto: VehiculeDto) {
  //     throw new Error('Method not implemented.');
  // }
  // static findOne(arg0: { where: { email: any; }; }) {
  //     throw new Error('Method not implemented.');
  // }
  

  @Column()
  NumImm: string;
  
  @Column()
  Numchassis: string;
  
  @Column()
  TypeImm: TypeImmatriculation;

  @ManyToOne(type => Client, client => client.vehicles)
  client: Client | string;

  // @RelationId((vehicle: Vehicule) => vehicle.client)
  // clientId: string;
}