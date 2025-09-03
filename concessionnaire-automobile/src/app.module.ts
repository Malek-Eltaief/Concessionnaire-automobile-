/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/entities/user.entity';
import { UserModule } from './user/user.module';


import { Vehicule } from './véhicule/entities/vehicule.entity';
import { VehiculeModule } from './véhicule/vehicule.module';
import { Agence } from './agence/entities/agence.entity';
import { AgenceModule } from './agence/agence.module';
import { AuthModule } from './auth/auth.module';
import { ClientModule } from './client/client.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'concessionnaireautomobile',
      entities: [User,Vehicule,Agence],
      synchronize: true,
      logging: true,
      autoLoadEntities: true,
    }),
    UserModule,
    VehiculeModule,
    AgenceModule,
    AuthModule,
    ClientModule
  ], 
})
export class AppModule {}
