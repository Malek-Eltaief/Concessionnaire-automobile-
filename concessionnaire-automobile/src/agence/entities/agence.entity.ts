/* eslint-disable prettier/prettier */
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Agence {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  Name: string;
  
}
