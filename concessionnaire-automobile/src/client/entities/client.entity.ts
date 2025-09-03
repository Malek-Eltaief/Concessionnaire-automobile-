/* eslint-disable prettier/prettier */
import { Vehicule } from 'src/véhicule/entities/vehicule.entity';
import { IVehicle } from 'src/véhicule/interfaces/vehicule.interface';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;


  @Column()
  numtel: number;
  
  @OneToMany(type => Vehicule, vehicle => vehicle.client)
  vehicles: IVehicle[] | string[];
  
}
