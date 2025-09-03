/* eslint-disable prettier/prettier */
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class RDV {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  date: Date;

  @Column()
  heure: string;

  @Column()
  type_service: string;

  @Column()
  kilometrage: number;


  
  
}
