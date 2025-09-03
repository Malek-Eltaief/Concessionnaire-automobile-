/* eslint-disable prettier/prettier */
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  Name: string;

}
