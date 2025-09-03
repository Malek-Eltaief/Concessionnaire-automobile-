/* eslint-disable prettier/prettier */
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Feature {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  Name: string;

}
